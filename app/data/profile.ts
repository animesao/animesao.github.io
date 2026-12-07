export interface FocusArea {
  id: string
  title: {
    ru: string
    en: string
  }
  description: {
    ru: string
    en: string
  }
  icon: string
  isCore: boolean
  tags: string[]
}

export interface DeveloperPrinciple {
  title: {
    ru: string
    en: string
  }
  description: {
    ru: string
    en: string
  }
  code: string
}

export interface WorkflowTool {
  id: string
  name: string
  role: {
    ru: string
    en: string
  }
  description: {
    ru: string
    en: string
  }
  icon: string
  url?: string
  accent: 'mint' | 'cream' | 'signal' | 'sky'
}

export interface ProfileData {
  handle: string
  name: string
  katakana: string
  tagline: {
    ru: string
    en: string
  }
  headline: {
    ru: string
    en: string
  }
  summary: {
    ru: string
    en: string
  }
  personalNote: {
    ru: string
    en: string
  }
  manifesto: {
    ru: string[]
    en: string[]
  }
  workflow: {
    platform: string
    editor: string
    aiModel: string
    vcs: string
    tools: WorkflowTool[]
    principles: DeveloperPrinciple[]
  }
  focusAreas: FocusArea[]
}

export const profileData: ProfileData = {
  handle: 'animesao',
  name: 'animesao',
  katakana: 'アニメサオ',
  tagline: {
    ru: 'Open-Source разработчик · Автор экосистемы Cardinal · AI-assisted Dev',
    en: 'Open-Source Developer · Creator of Cardinal · AI-assisted Dev'
  },
  headline: {
    ru: 'Разработка открытого ПО, контейнерных рантаймов и веб-инструментов с помощью AI-assisted workflows (Arena.ai, OpenCode).',
    en: 'Building open-source software, container runtimes, and web tooling powered by disciplined AI-assisted workflows (Arena.ai, OpenCode).'
  },
  summary: {
    ru: 'Независимый open-source разработчик и любитель аниме. Проектирую архитектуру и развиваю экосистему Cardinal — легковесный daemonless контейнерный рантайм на Go, API-демон Wings и веб-панель на Nuxt 4. В повседневной работе активно использую Arena.ai и OpenCode для анализа, ускорения разработки и проверки кода.',
    en: 'Independent open-source developer and anime enthusiast. I architect and maintain the Cardinal ecosystem — a lightweight daemonless container runtime in Go, the Wings API daemon, and a Nuxt 4 control panel. In my daily workflow I use Arena.ai and OpenCode to speed up reasoning, implementation, and code verification.'
  },
  personalNote: {
    ru: 'Люблю аниме и японскую визуальную культуру — от атмосферной научной фантастики до аккуратной тактической эстетики интерфейсов. Это напрямую вдохновило стиль этого сайта.',
    en: 'I love anime and Japanese visual culture — from atmospheric sci-fi to crisp tactical HUD aesthetics. That inspiration directly shapes the look and mood of this website.'
  },
  manifesto: {
    ru: [
      'Честное позиционирование: я не приписываю себе чужой опыт или фиктивные звания. Проектирую архитектуру, пишу и валидирую код, решаю реальные инженерные задачи.',
      'AI-assisted подход: использую Arena.ai, OpenCode и Gemini 3.8 Flash как практический инструмент разработки — для прототипирования, рефакторинга, поиска граничных случаев и ускорения рутины при полном контроле над архитектурой.',
      'Открытый исходный код: ключевые проекты и сам этот сайт публикуются на GitHub под открытыми лицензиями (Apache-2.0, AGPL-3.0, MIT) с понятной документацией и воспроизводимой сборкой.'
    ],
    en: [
      'Honest positioning: no exaggerated credentials or fabricated corporate titles. I architect systems, write and verify code, and solve real engineering challenges.',
      'AI-assisted methodology: I use Arena.ai, OpenCode, and Gemini 3.8 Flash as practical force-multipliers for rapid prototyping, refactoring, and edge-case discovery while retaining full ownership of architecture and code quality.',
      'Open source first: core projects and this website are published on GitHub under open licenses (Apache-2.0, AGPL-3.0, MIT) with clear documentation and reproducible builds.'
    ]
  },
  workflow: {
    platform: 'Arena.ai',
    editor: 'OpenCode',
    aiModel: 'Gemini 3.8 Flash',
    vcs: 'Git & GitHub',
    tools: [
      {
        id: 'arena-ai',
        name: 'Arena.ai',
        role: {
          ru: 'AI-платформа и агенты',
          en: 'AI Platform & Agents'
        },
        description: {
          ru: 'Использую в ежедневной работе для проектирования решений, рефакторинга, редизайна интерфейсов, генерации кода и проверки инженерных гипотез.',
          en: 'Part of my daily workflow for designing solutions, refactoring, UI redesigns, code generation, and validating engineering ideas.'
        },
        icon: 'i-lucide-bot',
        url: 'https://arena.ai',
        accent: 'mint'
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        role: {
          ru: 'Основная рабочая среда',
          en: 'Primary Environment'
        },
        description: {
          ru: 'Окружение для архитектурной работы, навигации по репозиториям и локальной координации AI-ассистентов.',
          en: 'Workspace for architectural design, repository navigation, and local AI-assistant coordination.'
        },
        icon: 'i-lucide-terminal-square',
        accent: 'cream'
      },
      {
        id: 'gemini-flash',
        name: 'Gemini 3.8 Flash',
        role: {
          ru: 'Языковая модель',
          en: 'Language Model'
        },
        description: {
          ru: 'Анализ технических спецификаций, генерация тестов, проверка граничных случаев и ускорение итераций.',
          en: 'Analyzing technical specifications, generating test suites, boundary checking, and rapid iteration.'
        },
        icon: 'i-lucide-sparkles',
        accent: 'sky'
      },
      {
        id: 'git-github',
        name: 'Git & GitHub',
        role: {
          ru: 'Open Source и CI/CD',
          en: 'Open Source & CI/CD'
        },
        description: {
          ru: 'Строгий контроль версий, атомарные коммиты, GitHub Actions и открытая публикация всех релизов.',
          en: 'Strict version control, atomic commits, GitHub Actions pipelines, and public release distribution.'
        },
        icon: 'i-simple-icons-github',
        url: 'https://github.com/animesao',
        accent: 'signal'
      }
    ],
    principles: [
      {
        code: 'P-01',
        title: {
          ru: 'Архитектура первична',
          en: 'Architecture First'
        },
        description: {
          ru: 'Чёткие границы компонентов, предсказуемый поток данных и чистые интерфейсы важнее поспешного кода.',
          en: 'Clear module boundaries, decoupled interfaces, and predictable data flow take precedence over hasty code.'
        }
      },
      {
        code: 'P-02',
        title: {
          ru: 'Честный статус и верификация',
          en: 'Truth in Status & Verification'
        },
        description: {
          ru: 'Никаких фиктивных бенчмарков или декоративных заглушек: код обязан собираться, тестироваться и проверяться.',
          en: 'No fabricated benchmarks or decorative placeholders: functional code must build, test, and pass verification.'
        }
      },
      {
        code: 'P-03',
        title: {
          ru: 'Осознанный AI-пайплайн',
          en: 'Conscious AI-Assisted Workflow'
        },
        description: {
          ru: 'Arena.ai и OpenCode ускоряют разработку и анализ, но ответственность за целостность и безопасность системы всегда на разработчике.',
          en: 'Arena.ai and OpenCode accelerate synthesis and iteration, while architectural integrity and safety always rest with the developer.'
        }
      },
      {
        code: 'P-04',
        title: {
          ru: 'Прагматичный минимализм',
          en: 'Pragmatic Minimalism'
        },
        description: {
          ru: 'Отказ от избыточных фоновых демонов и тяжёлых зависимостей там, где достаточно чистых примитивов Linux и статического бинарника.',
          en: 'Eliminating bloated background daemons and heavy dependencies wherever clean Linux primitives and static binaries suffice.'
        }
      }
    ]
  },
  focusAreas: [
    {
      id: 'containers',
      title: {
        ru: 'Контейнерные рантаймы и Linux',
        en: 'Container Runtimes & Linux'
      },
      description: {
        ru: 'Разработка на Go: Linux namespaces, cgroups v2, OverlayFS, сетевые мосты и запуск OCI-контейнеров без фонового демона.',
        en: 'Go systems engineering: Linux namespaces, cgroups v2, OverlayFS, network bridging, and OCI container execution without background daemons.'
      },
      icon: 'i-lucide-box',
      isCore: true,
      tags: ['Go', 'Namespaces', 'cgroups v2', 'OCI', 'OverlayFS']
    },
    {
      id: 'web-dev',
      title: {
        ru: 'Веб-приложения и панели управления',
        en: 'Web Apps & Control Panels'
      },
      description: {
        ru: 'Быстрые интерфейсы на Nuxt 4, Vue 3, TypeScript и Tailwind CSS 4. WebSocket-консоли, SSG и строгие контракты данных.',
        en: 'Fast interfaces with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS 4. WebSocket consoles, SSG, and clean data contracts.'
      },
      icon: 'i-lucide-layout-grid',
      isCore: true,
      tags: ['TypeScript', 'Nuxt 4', 'Vue 3', 'Tailwind CSS 4', 'SSG']
    },
    {
      id: 'ai-assisted',
      title: {
        ru: 'AI-assisted разработка',
        en: 'AI-Assisted Engineering'
      },
      description: {
        ru: 'Практическая работа с Arena.ai, OpenCode и Gemini 3.8 Flash: быстрое прототипирование, рефакторинг, тесты и верификация кода.',
        en: 'Practical engineering loops with Arena.ai, OpenCode, and Gemini 3.8 Flash: rapid prototyping, refactoring, tests, and code verification.'
      },
      icon: 'i-lucide-sparkles',
      isCore: true,
      tags: ['Arena.ai', 'OpenCode', 'Gemini 3.8 Flash', 'CI/CD']
    },
    {
      id: 'open-source',
      title: {
        ru: 'Open Source и дистрибуция',
        en: 'Open Source & Packaging'
      },
      description: {
        ru: 'Открытые репозитории на GitHub, сборка пакетов (.deb, .rpm, AppImage), скрипты установки и понятная техническая документация.',
        en: 'Public GitHub repositories, native packages (.deb, .rpm, AppImage), install scripts, and clear technical documentation.'
      },
      icon: 'i-lucide-git-branch',
      isCore: true,
      tags: ['GitHub', 'Apache-2.0', 'MIT', 'AppImage', 'Docs']
    },
    {
      id: 'secondary-plugins',
      title: {
        ru: 'Minecraft-плагины и игровые серверы',
        en: 'Minecraft Plugins & Game Servers'
      },
      description: {
        ru: 'Опыт настройки, контейнеризации игровых серверов (Paper / Java) и разработки плагинов — отсюда выросла идея Cardinal Panel.',
        en: 'Hands-on experience configuring and containerizing game servers (Paper / Java) and writing plugins — directly inspiring Cardinal Panel.'
      },
      icon: 'i-lucide-gamepad-2',
      isCore: false,
      tags: ['PaperMC', 'Java Runtime', 'Game Servers']
    },
    {
      id: 'secondary-bots',
      title: {
        ru: 'Discord-боты и автоматизация',
        en: 'Discord Bots & Automation'
      },
      description: {
        ru: 'Создание сервисных ботов и вспомогательных скриптов автоматизации на Python и Node.js.',
        en: 'Building utility Discord bots and practical automation scripts using Python and Node.js.'
      },
      icon: 'i-lucide-bot',
      isCore: false,
      tags: ['Python', 'Discord API', 'Automation']
    },
    {
      id: 'secondary-anime',
      title: {
        ru: 'Аниме и визуальная эстетика',
        en: 'Anime & Visual Aesthetics'
      },
      description: {
        ru: 'Люблю аниме и атмосферный японский сай-фай. Вдохновляюсь тактическими HUD-интерфейсами, чистой типографикой и контрастной палитрой.',
        en: 'Passionate about anime and atmospheric Japanese sci-fi. Inspired by tactical HUD interfaces, crisp typography, and moody color palettes.'
      },
      icon: 'i-lucide-tv',
      isCore: false,
      tags: ['Anime', 'Sci-Fi UI', 'Tactical HUD']
    }
  ]
}
