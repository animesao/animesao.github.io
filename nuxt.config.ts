// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n'
  ],

  devtools: {
    enabled: false
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png?v=2' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png?v=2' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=2' },
        { rel: 'shortcut icon', href: '/favicon.ico?v=2' }
      ]
    }
  },

  css: [
    '@fontsource/ibm-plex-sans/400.css',
    '@fontsource/ibm-plex-sans/500.css',
    '@fontsource/ibm-plex-sans/600.css',
    '@fontsource/ibm-plex-sans/700.css',
    '@fontsource/jetbrains-mono/400.css',
    '@fontsource/jetbrains-mono/500.css',
    '@fontsource/jetbrains-mono/600.css',
    '@fontsource/unbounded/600.css',
    '@fontsource/unbounded/700.css',
    '~/assets/css/main.css'
  ],

  ui: {
    fonts: false
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/en',
        '/about',
        '/en/about',
        '/projects',
        '/en/projects',
        '/projects/cardinal',
        '/en/projects/cardinal',
        '/projects/cardinal-wings',
        '/en/projects/cardinal-wings',
        '/projects/cardinal-panel',
        '/en/projects/cardinal-panel',
        '/projects/cardinal-blueprints',
        '/en/projects/cardinal-blueprints',
        '/projects/animesao-site',
        '/en/projects/animesao-site',
        '/stack',
        '/en/stack',
        '/notes',
        '/en/notes',
        '/notes/cardinal-v2-5-0-release',
        '/en/notes/cardinal-v2-5-0-release',
        '/notes/panel-wings-architecture',
        '/en/notes/panel-wings-architecture',
        '/notes/daemonless-runtime-principles',
        '/en/notes/daemonless-runtime-principles',
        '/sitemap.xml',
        '/api/versions'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'ru',
    locales: [
      { code: 'ru', language: 'ru-RU', name: 'Русский' },
      { code: 'en', language: 'en-US', name: 'English' }
    ],
    vueI18n: './i18n.config.ts'
  },

  icon: {
    provider: 'none',
    fallbackToApi: false,
    clientBundle: {
      scan: true,
      icons: [
        'lucide:bot',
        'lucide:box',
        'lucide:cpu',
        'lucide:file-json',
        'lucide:gamepad-2',
        'lucide:git-branch',
        'lucide:layers',
        'lucide:layout-dashboard',
        'lucide:layout-grid',
        'lucide:sparkle',
        'lucide:sparkles',
        'lucide:terminal-square',
        'lucide:tv',
        'simple-icons:discord',
        'simple-icons:github',
        'simple-icons:go',
        'simple-icons:html5',
        'simple-icons:linux',
        'simple-icons:nuxtdotjs',
        'simple-icons:pnpm',
        'simple-icons:python',
        'simple-icons:sqlite',
        'simple-icons:tailwindcss',
        'simple-icons:typescript',
        'simple-icons:vuedotjs'
      ]
    }
  }
})
