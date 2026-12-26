import { createHash } from "node:crypto";
import { readFileSync, readdirSync, realpathSync, unlinkSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const photo = /\.(?:jpe?g|png|webp|avif|heic|tiff?|gif)$/i;
const digest = file => createHash("sha256").update(readFileSync(file)).digest("hex");

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.isSymbolicLink()) throw new Error("Unexpected symlink: " + path);
    return entry.isDirectory() ? files(path) : [path];
  });
}

export const protectPhotos = {
  name: "protect-photos",
  hooks: {
    "astro:build:done": ({ dir, logger }) => {
      const out = realpathSync(fileURLToPath(dir));
      if (out !== resolve(realpathSync(root), "dist")) throw new Error("Unexpected build directory");
      const originals = new Set(["gallery", "people"].flatMap(folder =>
        files(join(root, "src/assets", folder)).filter(f => photo.test(f)).map(digest)
      ));
      const built = files(out);
      const pages = built.filter(f => /\.(?:html|css|m?js|json|xml|svg|txt)$/i.test(f))
        .map(f => readFileSync(f, "utf8")).join("\n");
      // Vite can emit a byte-for-byte source copy alongside Astro's optimized assets.
      const copies = built.filter(f => photo.test(f) && originals.has(digest(f)));
      for (const file of copies) {
        if (pages.includes(basename(file))) {
          throw new Error("A page references an original photo. Use an optimized image: " + relative(out, file));
        }
      }
      for (const file of copies) unlinkSync(file);
      logger.info(`Excluded ${copies.length} unreferenced photo originals from the build.`);
    },
  },
};
