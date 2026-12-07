export type TechStatus = 'in-projects' | 'current-stack' | 'planned' | 'learning'

export interface TechItem {
  id: string
  name: string
  category: 'languages' | 'web' | 'systems' | 'ai-tooling'
  status: TechStatus
  statusLabel: {
    ru: string
    en: string
  }
  context: {
    ru: string
    en: string
  }
  icon: string
  highlight?: boolean
}

export interface TechCategory {
  id: string
  code: string
  katakana: string
  title: {
    ru: string
    en: string
  }
  description: {
    ru: string
    en: string
  }
  items: TechItem[]
}

export const techStackData: TechCategory[] = [
  {
    id: 'languages',
    code: '01',
    katakana: '言語',
    title: {
      ru: 'Языки программирования',
      en: 'Programming Languages'
    },
    description: {
      ru: 'Ключевые языки реализации системных рантаймов, демонов и веб-приложений.',
      en: 'Core implementation languages across systems engineering and full-stack applications.'
    },
    items: [
      {
        id: 'go',
        name: 'Go',
        category: 'languages',
        status: 'in-projects',
        statusLabel: {
          ru: 'В ключевых проектах',
          en: 'In Core Projects'
        },
        context: {
          ru: 'Основной язык рантайма Cardinal и демона Cardinal Wings. Системные вызовы Linux, cgroups v2, namespaces, сетевые мосты и конкурентные HTTP/SSE-серверы.',
          en: 'Primary systems language powering the Cardinal runtime and Cardinal Wings daemon. Direct Linux syscalls, cgroups v2, namespaces, Netlink, and SSE streaming.'
        },
        icon: 'i-simple-icons-go',
        highlight: true
      },
      {
        id: 'typescript',
        name: 'TypeScript & JavaScript',
        category: 'languages',
        status: 'in-projects',
        statusLabel: {
          ru: 'В ключевых проектах',
          en: 'In Core Projects'
        },
        context: {
          ru: 'Основной язык веб-экосистемы: разработка веб-панели Cardinal Panel (Nuxt 4, Drizzle ORM), этого персонального сайта, утилит и API-интеграций.',
          en: 'Core language for web engineering: powering Cardinal Panel (Nuxt 4, Drizzle ORM), this personal portfolio website, utilities, and API bridges.'
        },
        icon: 'i-simple-icons-typescript',
        highlight: true
      },
      {
        id: 'python',
        name: 'Python',
        category: 'languages',
        status: 'learning',
        statusLabel: {
          ru: 'Эксперименты и скрипты',
          en: 'Experiments & Scripts'
        },
        context: {
          ru: 'Применяется для прикладного скриптинга, автоматизации рутинных задач, вспомогательных ботов и исследования алгоритмов.',
          en: 'Used for practical scripting, automation workflows, service bots, and algorithmic experiments.'
        },
        icon: 'i-simple-icons-python',
        highlight: false
      },
      {
        id: 'html-css',
        name: 'HTML5 & Modern CSS',
        category: 'languages',
        status: 'in-projects',
        statusLabel: {
          ru: 'В проектах',
          en: 'In Projects'
        },
        context: {
          ru: 'Семантическая разметка, CSS-переменные, тёмная тема, адаптивные сетки и доступность (a11y).',
          en: 'Semantic markup, CSS custom properties, native dark mode, responsive layouts, and accessibility standards.'
        },
        icon: 'i-simple-icons-html5',
        highlight: false
      }
    ]
  },
  {
    id: 'web',
    code: '02',
    katakana: 'ウェブ',
    title: {
      ru: 'Веб-разработка и данные',
      en: 'Web & Data Layer'
    },
    description: {
      ru: 'Инструменты построения интерфейсов, серверных приложений и баз данных.',
      en: 'Modern UI engineering, full-stack application frameworks, and database layers.'
    },
    items: [
      {
        id: 'nuxt',
        name: 'Nuxt 4',
        category: 'web',
        status: 'current-stack',
        statusLabel: {
          ru: 'Текущий стек',
          en: 'Current Stack'
        },
        context: {
          ru: 'Основной фреймворк для веб-приложений: на нём реализованы Cardinal Panel (full-stack с Nitro и Drizzle ORM) и этот сайт (SSG-архитектура).',
          en: 'Core web framework: powers both Cardinal Panel (full-stack with Nitro server and Drizzle ORM) and this site (SSG architecture).'
        },
        icon: 'i-simple-icons-nuxtdotjs',
        highlight: true
      },
      {
        id: 'vue',
        name: 'Vue 3',
        category: 'web',
        status: 'current-stack',
        statusLabel: {
          ru: 'Текущий стек',
          en: 'Current Stack'
        },
        context: {
          ru: 'Composition API, строгая типизация в SFC, реактивное состояние интерфейсов и живых консолей.',
          en: 'Composition API, strict typing across SFCs, and real-time reactive state management for dashboard and console.'
        },
        icon: 'i-simple-icons-vuedotjs',
        highlight: true
      },
      {
        id: 'drizzle',
        name: 'Drizzle ORM & SQLite / MySQL',
        category: 'web',
        status: 'in-projects',
        statusLabel: {
          ru: 'В Cardinal Panel',
          en: 'In Cardinal Panel'
        },
        context: {
          ru: 'Слой данных Cardinal Panel: строго типизированные схемы, автоматические миграции, поддержка локального SQLite и внешнего MySQL.',
          en: 'Data layer in Cardinal Panel: type-safe schemas, automated migrations, out-of-the-box SQLite with production MySQL support.'
        },
        icon: 'i-simple-icons-sqlite',
        highlight: true
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS 4',
        category: 'web',
        status: 'current-stack',
        statusLabel: {
          ru: 'Текущий стек',
          en: 'Current Stack'
        },
        context: {
          ru: 'Стилизация интерфейсов, кастомные `@utility`-слои и дизайн-токены.',
          en: 'Interface styling, custom utility layers, and consistent design tokens.'
        },
        icon: 'i-simple-icons-tailwindcss',
        highlight: true
      }
    ]
  },
  {
    id: 'systems',
    code: '03',
    katakana: 'システム',
    title: {
      ru: 'Системы и инфраструктура',
      en: 'Systems & Infrastructure'
    },
    description: {
      ru: 'Контейнерные примитивы Linux, контроль версий и среды сборки.',
      en: 'Linux containerization primitives, version control systems, and build tooling.'
    },
    items: [
      {
        id: 'linux-primitives',
        name: 'Linux Namespaces & cgroups v2',
        category: 'systems',
        status: 'in-projects',
        statusLabel: {
          ru: 'В рантайме Cardinal',
          en: 'In Cardinal Runtime'
        },
        context: {
          ru: 'Прямая изоляция процессов через unshare / clone(2) (PID/Mount/Net/UTS/IPC), контроль ресурсов через cgroups v2 и оверлейная ФС OverlayFS.',
          en: 'Direct Linux process isolation via unshare / clone(2), fine-grained cgroups v2 resource controllers, and OverlayFS layered filesystem.'
        },
        icon: 'i-simple-icons-linux',
        highlight: true
      },
      {
        id: 'git-github',
        name: 'Git & GitHub',
        category: 'systems',
        status: 'current-stack',
        statusLabel: {
          ru: 'Постоянно',
          en: 'Daily Use'
        },
        context: {
          ru: 'Основная площадка для открытого исходного кода, релизов, GitHub Actions и управления версиями (Cardinal, Wings, Panel, Blueprints).',
          en: 'Primary platform for open-source repositories, releases, GitHub Actions, and versioning across the entire ecosystem.'
        },
        icon: 'i-simple-icons-github',
        highlight: true
      },
      {
        id: 'node-pnpm',
        name: 'Node.js & pnpm',
        category: 'systems',
        status: 'current-stack',
        statusLabel: {
          ru: 'Текущий стек',
          en: 'Current Stack'
        },
        context: {
          ru: 'Быстрый менеджер пакетов с контентно-адресуемым хранилищем и среда выполнения инструментов сборки.',
          en: 'Fast package manager with content-addressable storage and modern runtime for developer tooling.'
        },
        icon: 'i-simple-icons-pnpm',
        highlight: false
      }
    ]
  },
  {
    id: 'ai-tooling',
    code: '04',
    katakana: 'エーアイ',
    title: {
      ru: 'AI-assisted Development среда',
      en: 'AI-Assisted Development'
    },
    description: {
      ru: 'Фактический набор AI-инструментов для ежедневной разработки, анализа и верификации кода.',
      en: 'Confirmed AI tooling stack used daily for coding, design exploration, analysis, and verification.'
    },
    items: [
      {
        id: 'arena-ai',
        name: 'Arena.ai',
        category: 'ai-tooling',
        status: 'current-stack',
        statusLabel: {
          ru: 'Ежедневно в работе',
          en: 'Daily Workflow'
        },
        context: {
          ru: 'Использую для практической разработки, архитектурного анализа, рефакторинга репозиториев, UI/UX-редизайна и быстрой проверки решений.',
          en: 'Used daily for practical coding, architectural analysis, repository refactoring, UI/UX redesigns, and rapid solution verification.'
        },
        icon: 'i-lucide-bot',
        highlight: true
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        category: 'ai-tooling',
        status: 'current-stack',
        statusLabel: {
          ru: 'Основная среда',
          en: 'Primary Environment'
        },
        context: {
          ru: 'Основная рабочая среда для AI-ассистивной разработки, рефакторинга и навигации по кодовой базе.',
          en: 'Primary working IDE environment for AI-assisted development, refactoring, and codebase navigation.'
        },
        icon: 'i-lucide-terminal-square',
        highlight: true
      },
      {
        id: 'gemini-flash',
        name: 'Gemini 3.8 Flash',
        category: 'ai-tooling',
        status: 'current-stack',
        statusLabel: {
          ru: 'В рабочем пайплайне',
          en: 'In Pipeline'
        },
        context: {
          ru: 'Анализ архитектуры, ускорение рутинных операций, генерация вариантов решений и поиск ошибок.',
          en: 'Architectural analysis, accelerating routine implementation, alternative synthesis, and bug discovery.'
        },
        icon: 'i-lucide-sparkle',
        highlight: true
      }
    ]
  }
]
