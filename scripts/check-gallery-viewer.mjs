import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

// Keep image downloads pending to check responsiveness and stale-load races.
class Element {
  events = new Map();
  style = { overflow: "", setProperty() {} };
  dataset = {};
  attributes = {};
  hidden = false;
  open = false;
  textContent = "";
  addEventListener(name, fn) {
    const listeners = this.events.get(name) ?? [];
    listeners.push(fn);
    this.events.set(name, listeners);
  }
  async fire(name, event = {}) {
    for (const fn of this.events.get(name) ?? []) await fn(event);
  }
  setAttribute(key, value) { this.attributes[key] = value; }
  removeAttribute(key) { delete this.attributes[key]; }
  showModal() { this.open = true; }
  close() { this.open = false; }
  focus() {}
  querySelector() { return { currentSrc: "loaded-thumbnail.webp" }; }
}
const elements = new Map();
const element = id => {
  if (!elements.has(id)) elements.set(id, new Element());
  return elements.get(id);
};
const photos = ["a", "b", "c"].map(name => ({
  src: `${name}.webp`, preview: `${name}-small.webp`, alt: name,
  width: 1200, height: 900, transform: "",
}));
const trigger = new Element();
trigger.dataset = { photos: JSON.stringify(photos), caption: "Album", date: "June 2026" };
const downloads = new Map();
class PendingImage {
  complete = false;
  naturalWidth = 0;
  decode() {
    assert.ok(!downloads.has(this.src), "reuse existing photo requests");
    return new Promise(resolve => downloads.set(this.src, () => {
      this.complete = true;
      this.naturalWidth = 1200;
      resolve();
    }));
  }
}
const source = fs.readFileSync(new URL("../src/components/GalleryGrid.astro", import.meta.url), "utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
vm.runInNewContext(ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022 },
}).outputText, {
  document: { getElementById: element, querySelectorAll: () => [trigger], body: element("body") },
  window: { Image: PendingImage },
  getComputedStyle: () => ({ transform: "none" }),
  matchMedia: () => ({ matches: true, addEventListener() {} }),
});
const settle = async src => { downloads.get(src)(); await Promise.resolve(); await Promise.resolve(); await Promise.resolve(); };
const dialog = element("lightbox");
const image = element("lightbox-img");
await trigger.fire("click");
assert.equal(dialog.open, true, "open without waiting for the large image");
assert.equal(image.src, "loaded-thumbnail.webp");
assert.equal(element("lightbox-photo").attributes["aria-busy"], "true");
assert.ok(downloads.has("b.webp") && downloads.has("c.webp"), "warm adjacent photos");
await element("lightbox-next").fire("click");
await element("lightbox-next").fire("click");
assert.equal(element("lightbox-count").textContent, "3 / 3", "rapid clicks register while loading");
await settle("b.webp");
assert.notEqual(image.src, "b.webp", "an older response cannot replace the selected photo");
await settle("c.webp");
assert.equal(image.src, "c.webp");
assert.equal(element("lightbox-photo").attributes["aria-busy"], "false");
await element("lightbox-photo").fire("click");
assert.equal(dialog.open, false, "photo click closes without waiting for a download");
await settle("a.webp");
assert.equal(dialog.open, false, "late image does not reopen the viewer");
assert.equal(image.src, "c.webp", "late image does not replace closed-viewer content");
assert.equal(element("body").style.overflow, "");
await trigger.fire("click");
assert.equal(image.src, "a.webp", "reuse a decoded photo on reopen");
await dialog.fire("keydown", { key: "ArrowRight", preventDefault() {} });
assert.equal(element("lightbox-count").textContent, "2 / 3");
await dialog.fire("cancel", { preventDefault() {} });
assert.equal(dialog.open, false);
console.log("Gallery checks passed: immediate opening, preload, rapid switching, stale-response guard, close and reopen.");
