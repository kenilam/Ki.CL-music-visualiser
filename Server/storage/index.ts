import { Storage, type Bucket } from '@google-cloud/storage';

// The tracks keep the collection's own file names, which never change, so they can be cached for good.
export const PREFIX = 'music-visualiser/';

export const CACHE_CONTROL = 'public, max-age=31536000, immutable';

let bucket: Bucket | undefined;

export const files = () => {
  return (bucket ??= new Storage().bucket(
    process.env.GOOGLE_STORAGE_BUCKET_ID ?? ''
  ));
};

export { serve } from './serve.js';
