/** The dynamic segments, named after a track's fields: `/:group/:type/:id`, then `/play`. */
const PARAMS = {
  group: 'group',
  id: 'id',
  type: 'type',
} as const;

const PLAY = 'play';

/** Sent when the API ends the session, so the standalone shell starts a new one. */
const SESSION_ENDED = 'kicl:session-ended';

/** Root of every class and custom property this remote owns. */
const CLASS_NAME = 'kicl--music-visualiser';

/** Local storage key for the listener's volume, in `[0, 1]`. */
const VOLUME_STORAGE_KEY = `${CLASS_NAME}--volume`;

export { CLASS_NAME, PARAMS, PLAY, SESSION_ENDED, VOLUME_STORAGE_KEY };
