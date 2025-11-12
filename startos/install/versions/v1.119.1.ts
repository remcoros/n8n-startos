import { VersionInfo } from '@start9labs/start-sdk'

export const v1_119_1 = VersionInfo.of({
  version: '1.119.1:1.0',  
  releaseNotes: 'Update n8n to version 1.119.1',
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {}
  },
})

export const N8N_VERSION = '1.119.1'