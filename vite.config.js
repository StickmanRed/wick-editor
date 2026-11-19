import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
    base: process.env.PUBLIC_URL || "/",
    server: {
        port: 3000,
        open: true
    },
    build: {
        outDir: 'build',
        target: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4']
        /* Vite Baseline seems to cover this browserslist config
        "browserslist": [
            ">0.2%",
            "not dead",
            "not ie <= 11",
            "not op_mini all"
        ], */
    },
    plugins: [react()],
    resolve: {
        alias: {
            "Editor": path.resolve(import.meta.dirname, "src/Editor"),
            "resources": path.resolve(import.meta.dirname, "src/resources"),
            "files": path.resolve(import.meta.dirname, "src/files")
        },
    }
});