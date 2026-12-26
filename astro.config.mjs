// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { protectPhotos } from './scripts/protect-photos.mjs';

function resourceImages() {
  /** @param {import('hast').Root} tree @param {import('vfile').VFile} file */
  return (tree, file) => {
    if (!file.path?.match(/[/\\]content[/\\]resources[/\\]/)) return;
    /** @param {import('hast').Root | import('hast').RootContent} node */
    const walk = (node) => {
      if (node.type === 'element' && node.tagName === 'img') {
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
      }
      if ('children' in node) node.children.forEach(walk);
    };
    walk(tree);
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://whuseislab.com',

  markdown: {
    processor: unified({ rehypePlugins: [resourceImages] })
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap(), protectPhotos]
});
