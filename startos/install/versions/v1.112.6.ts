import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const v1_112_6 = VersionInfo.of({
  version: '1.112.6:1.0',  
  releaseNotes: 'Initial release of n8n for StartOS',
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

export const N8N_VERSION = '1.112.6'