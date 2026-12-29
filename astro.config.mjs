// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://enoki.ca',
	outDir: './docs',
	// Astro's default drops the space at a line break before a tag ("and<strong>").
	compressHTML: false,
});
