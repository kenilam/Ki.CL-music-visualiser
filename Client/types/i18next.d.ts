import 'i18next';

import type musicVisualiser from 'music-visualiser/locales/en-US/music-visualiser.json';

/**
 * Keys are checked against the English file, which seeds the database. Kept
 * outside `src`, so it stays out of the types Ki.CL downloads: Ki.CL declares
 * its own namespaces, and two declarations of `resources` would collide.
 */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'music-visualiser';
    resources: {
      'music-visualiser': typeof musicVisualiser;
    };
  }
}
