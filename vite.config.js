import { defineConfig } from 'vite';

export default defineConfig({
    // Use relative base path to ensure assets work on any subpath (e.g. GitHub Pages project sites)
    base: './',
    build: {
        outDir: 'dist',
    }
});
