import { exec } from 'child_process'
import { sdk } from './sdk'
import { uiPort } from './utils'

export const main = sdk.setupMain(async ({ effects, started }) => {
  const subcontainer = await sdk.SubContainer.of(
    effects,
    {
      imageId: 'main',
    },
    sdk.Mounts.of().mountVolume({
      volumeId: 'main',
      subpath: null,
      mountpoint: '/home/node/.n8n',
      readonly: false,
      type: 'directory',
    }),
    'main',
  )

  // change owner of '/home/node/.n8n' to the 'node' user/group,
  // need to do this from the root container and use uid/gid
  exec('chown -R 1000:1000 /media/startos/volumes/main')

  return sdk.Daemons.of(effects, started).addDaemon('primary', {
    subcontainer: subcontainer,
    exec: {
      command: ['tini', '--', '/docker-entrypoint.sh'], // The command to start the daemon.
      cwd: '/home/node',
      user: 'node',
      runAsInit: true,
      env: {
        // https://docs.n8n.io/hosting/configuration/environment-variables
        DB_SQLITE_POOL_SIZE: '2',
        N8N_RUNNERS_ENABLED: 'true',
        N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS: 'true',
        N8N_HIDE_USAGE_PAGE: 'true',
        N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
        N8N_HIRING_BANNER_ENABLED: 'false',
        N8N_DIAGNOSTICS_ENABLED: 'false', // note: this also disables 'Ask AI' in the Code node
      },
    },
    ready: {
      display: 'Web Interface', // If null, the health check will NOT be displayed to the user. If provided, this string will be the name of the health check and displayed to the user.
      // The function below determines the health status of the daemon.
      fn: () =>
        sdk.healthCheck.checkWebUrl(effects, 'http://n8n.startos:' + uiPort, {
          successMessage: 'The web interface is ready',
          errorMessage: 'The web interface is unreachable',
        }),
    },
    requires: [],
  })
})
