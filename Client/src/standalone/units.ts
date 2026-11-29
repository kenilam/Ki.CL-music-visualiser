const UNITS = {
  api: {
    address: '/api',
    env: 'KICL_API_URL',
    local: 'http://localhost:3100',
  },
  design: {
    address: '/design',
    env: 'KICL_DESIGN_URL',
    local: 'http://localhost:3200',
  },
  i18n: {
    address: '/i18n',
    env: 'KICL_I18N_URL',
    local: 'http://localhost:3501',
  },
  'music-visualiser': {
    address: '/music-visualiser',
    env: 'KICL_MUSIC_VISUALISER_URL',
    local: 'http://localhost:3801',
  },
} as const;

export { UNITS };
