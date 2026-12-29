import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, createServer } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDevServer = process.argv.includes('--dev');

const sharedConfig = {
  configFile: false,
  root: path.resolve(__dirname, 'client'),
  publicDir: false,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: path.resolve(__dirname, 'public'),
    emptyOutDir: false,
    assetsDir: 'assets',
  },
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
};

if (isDevServer) {
  const server = await createServer(sharedConfig);
  await server.listen();
  server.printUrls();
} else {
  fs.rmSync(path.resolve(__dirname, 'public/assets'), { recursive: true, force: true });
  await build(sharedConfig);
}
