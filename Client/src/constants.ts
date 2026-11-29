/** The dynamic segments, named after a track's fields: `/:group/:type/:id`, then `/play`. */
const PARAMS = {
  group: 'group',
  id: 'id',
  type: 'type',
} as const;

const PLAY = 'play';

/** Root of every class and custom property this remote owns. */
const CLASS_NAME = 'kicl--music-visualiser';

/** Local storage key for the listener's volume, in `[0, 1]`. */
const VOLUME_STORAGE_KEY = `${CLASS_NAME}--volume`;

export { CLASS_NAME, PARAMS, PLAY, VOLUME_STORAGE_KEY };
