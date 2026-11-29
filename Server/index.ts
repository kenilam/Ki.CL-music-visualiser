import './environment.js';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';

import { precompressed } from './precompressed.js';
import * as storage from './storage/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const PORT =
  Number(process.env.MUSIC_VISUALISER_SERVER_PORT || process.env.PORT) || 3801;
const DIST = path.join(root, 'Client/dist');

const app = express();

app.get('/files/:name', storage.serve);
app.head('/files/:name', storage.serve);

app.use(
  '/client',
  precompressed(DIST),
  express.static(DIST, {
    setHeaders(response, file) {
      response.setHeader(
        'Cache-Control',
        file.includes('/assets/')
          ? 'public, max-age=31536000, immutable'
          : 'no-cache'
      );
    },
  })
);

app.listen(PORT, () => {
  console.log(`Music Visualiser on ${PORT}`);
});
