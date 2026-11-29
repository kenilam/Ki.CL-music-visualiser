import { Storage, type Bucket } from '@google-cloud/storage';

import * as environment from '@/environment.js';

// The tracks keep the collection's own file names, which never change, so they can be cached for good.
export const PREFIX = 'music-visualiser/';

export const CACHE_CONTROL = 'public, max-age=31536000, immutable';

let bucket: Bucket | undefined;

export const files = () => {
  return (bucket ??= new Storage().bucket(
    environment.GOOGLE_STORAGE_BUCKET_ID
  ));
};

export { serve } from './serve.js';
