import { setupManifest } from '@start9labs/start-sdk'
import { SDKImageInputSpec } from '@start9labs/start-sdk/base/lib/types/ManifestTypes'
import { N8N_VERSION } from './install/versions'

const BUILD = process.env.BUILD || ''

const architectures =
  BUILD === 'x86_64' || BUILD === 'aarch64' ? [BUILD] : ['x86_64', 'aarch64']

export const manifest = setupManifest({
  id: 'n8n',
  title: 'n8n',
  license: 'Sustainable Use',
  wrapperRepo: 'https://github.com/remcoros/n8n-startos',
  upstreamRepo: 'https://github.com/n8n-io/n8n',
  supportSite: 'https://n8n.io/support/',
  marketingSite: 'https://n8n.io/',
  donationUrl: null,
  docsUrl: 'https://github.com/remcoros/n8n-startos/blob/main/instructions.md',
  description: {
    short: 'n8n - A powerful workflow automation tool',
    long: 'n8n is an easy-to-use workflow automation tool. It allows you to connect various apps and services, automate tasks, and create complex workflows with minimal effort. With a sleek and user-friendly interface, n8n ensures you stay productive and focused on what matters most.',
  },
  volumes: ['main'],
  images: {
    main: {
      arch: architectures,
      source: {
        dockerTag: 'ghcr.io/n8n-io/n8n:' + N8N_VERSION,
      },
    } as SDKImageInputSpec,
  },
  hardwareRequirements: {
    arch: architectures,
  },
  alerts: {
    install: null,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
