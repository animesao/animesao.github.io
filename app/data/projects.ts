export type ProjectStatus = 'released' | 'active-dev' | 'planned' | 'prototype'

export interface ProjectFeature {
  title: {
    ru: string
    en: string
  }
  description: {
    ru: string
    en: string
  }
  implemented: boolean
}

export interface ProjectItem {
  id: string
  slug: string
  name: string
  role: {
    ru: string
    en: string
  }
  tagline: {
    ru: string
    en: string
  }
  summary: {
    ru: string
    en: string
  }
  fullDescription: {
    ru: string[]
    en: string[]
  }
  status: ProjectStatus
  statusLabel: {
    ru: string
    en: string
  }
  versionBadge: string
  license: string
  language: string
  technologies: string[]
  ecosystemRole: 'core-runtime' | 'api-daemon' | 'control-plane' | 'blueprints' | 'standalone'
  links: {
    github?: string
    website?: string
    docs?: string
  }
  architecture: {
    ru: string
    en: string
  }
  commandExample?: string
  features: ProjectFeature[]
  isFeatured: boolean
}

export const projectsData: ProjectItem[] = [
  {
    id: 'cardinal',
    slug: 'cardinal',
    name: 'Cardinal',
    role: {
      ru: 'Флагманский проект: лёгкий daemonless container runtime',
      en: 'Flagship Project: Lightweight Daemonless Container Runtime'
    },
    tagline: {
      ru: 'No daemon. No Docker. Just containers.',
      en: 'No daemon. No Docker. Just containers.'
    },
    summary: {
      ru: 'Статический бинарный файл (~5 МБ) на Go, запускающий OCI-контейнеры напрямую через Linux namespaces (PID, Mount, Net, UTS, IPC), cgroups v2 и OverlayFS без постоянного фонового сервиса.',
      en: 'A static ~5 MB binary in Go that runs OCI containers directly via Linux namespaces (PID, Mount, Net, UTS, IPC), cgroups v2, and OverlayFS with zero background daemon overhead.'
    },
    fullDescription: {
      ru: [
        'Cardinal решает фундаментальную задачу запуска изолированных рабочих нагрузок на Linux без громоздкой инфраструктуры daemon-сервисов. В отличие от традиционных решений с непрерывно работающим root-демоном, Cardinal выполняет запуск изолированного процесса и завершает управляющий контекст, снижая потребление памяти хоста.',
        'Рантайм поддерживает загрузку и распаковку OCI-образов из реестров, мостовую и host-сеть, динамическое управление портами без перезапуска контейнера (cardinal port add/rm), живой мониторинг ресурсов через cgroups v2 (cardinal stats), подключение через Unix socket (cardinal attach) и кластерную оркестрацию.',
        'Проект распространяется в GitHub Releases в форматах .deb, .rpm, .pkg.tar.zst, .apk и статических .tar.gz архивах (amd64 / arm64), а также в виде amd64 AppImage с cosign-подписями и каналами установки stable/dev.'
      ],
      en: [
        'Cardinal addresses the challenge of running isolated Linux workloads without the memory and process overhead of persistent background daemons. Unlike traditional container platforms that rely on a continuous daemon, Cardinal spawns container processes and releases host overhead.',
        'The runtime natively supports pulling and extracting OCI images from container registries, bridge and host networking, dynamic port mapping without container restarts (cardinal port add/rm), real-time cgroups v2 resource metrics (cardinal stats), Unix-socket attachments (cardinal attach), and cluster orchestration.',
        'Distributed via GitHub Releases as native .deb, .rpm, .pkg.tar.zst, and .apk packages, static .tar.gz archives (amd64 / arm64), and an amd64 AppImage with cosign signatures plus stable/dev installer channels.'
      ]
    },
    status: 'active-dev',
    statusLabel: {
      ru: 'Активная разработка · v2.5.x',
      en: 'Active Development · v2.5.x'
    },
    versionBadge: 'v2.5.0',
    license: 'Apache-2.0',
    language: 'Go',
    technologies: ['Go', 'Linux Namespaces', 'cgroups v2', 'OverlayFS', 'iptables', 'OCI Specification', 'Unix Sockets'],
    ecosystemRole: 'core-runtime',
    links: {
      github: 'https://github.com/animesao/cardinal'
    },
    architecture: {
      ru: 'Чистый CLI-рантайм на Go. Взаимодействие с ядром через unshare, nsenter, cgroups v2 и Netlink. Отдельный режим `cardinal serve` предоставляет совместимый HTTP API для внешних агентов управления.',
      en: 'Pure CLI runtime in Go. Direct Linux kernel interaction via unshare, nsenter, cgroups v2, and Netlink. Dedicated `cardinal serve` mode provides an HTTP API for external management daemons.'
    },
    commandExample: 'cardinal run -d -n web -p 8081:80 nginx:alpine\ncardinal stats web\ncardinal port add web 9000:9000',
    features: [
      {
        title: { ru: 'Daemonless архитектура', en: 'Daemonless Architecture' },
        description: { ru: 'Никаких постоянных процессов-демонов в памяти между запусками команд', en: 'Zero resident background processes between command invocations' },
        implemented: true
      },
      {
        title: { ru: 'Статический бинарник ~5 МБ', en: '~5 MB Static Binary' },
        description: { ru: 'Автономная сборка без внешних динамических зависимостей', en: 'Self-contained binary with zero external dynamic library dependencies' },
        implemented: true
      },
      {
        title: { ru: 'Поддержка OCI-образов', en: 'OCI Image Compatibility' },
        description: { ru: 'Загрузка и распаковка слоёв Docker Hub и стандартных OCI-реестров', en: 'Direct layer pull and extraction from Docker Hub and compliant OCI registries' },
        implemented: true
      },
      {
        title: { ru: 'Динамическое управление портами', en: 'Dynamic Port Forwarding' },
        description: { ru: 'Добавление и удаление портов на лету без перезапуска контейнера', en: 'Live addition and removal of host port mappings without stopping containers' },
        implemented: true
      },
      {
        title: { ru: 'Живая статистика cgroups v2', en: 'Live cgroups v2 Metrics' },
        description: { ru: 'Стриминг потребления CPU, памяти, I/O и PID в реальном времени', en: 'Streaming real-time CPU, RAM, I/O, and PID metrics from cgroup v2 controllers' },
        implemented: true
      },
      {
        title: { ru: 'Кластерная оркестрация и FaaS', en: 'Cluster Orchestration & FaaS' },
        description: { ru: 'Поддержка распределённых нод и функций-как-сервис на базе встроенного оркестратора', en: 'Multi-node workload dispatch and serverless function primitives via internal orchestrator' },
        implemented: true
      }
    ],
    isFeatured: true
  },
  {
    id: 'cardinal-wings',
    slug: 'cardinal-wings',
    name: 'Cardinal Wings',
    role: {
      ru: 'REST API демон и фасад управления экосистемы Cardinal',
      en: 'REST API Daemon & Control Plane Facade for Cardinal'
    },
    tagline: {
      ru: 'REST API daemon for remote management and cluster control.',
      en: 'REST API daemon for remote management and cluster control.'
    },
    summary: {
      ru: 'Высокопроизводительный HTTP REST API демон на Go, выступающий связующим звеном между рантаймом Cardinal и веб-панелью управления Cardinal Panel.',
      en: 'High-performance HTTP REST API daemon in Go acting as the unified control interface between the Cardinal runtime and Cardinal Panel.'
    },
    fullDescription: {
      ru: [
        'cardinal-wings — это отдельный Go-модуль, предоставляющий унифицированный HTTP API интерфейс для удалённого управления одним хостом или всем кластером Cardinal без необходимости прямого SSH-доступа.',
        'Демон реализует строгую аутентификацию по Bearer токенам с разграничением ролей (readonly / admin), ограничение частоты запросов (rate limiting), аудит всех модифицирующих операций, живой стриминг логов и интерактивных сессий (exec) по Server-Sent Events (SSE).',
        'Включает встроенный изолированный SFTP-сервер для защищённого доступа к файлам каждого отдельного контейнера.'
      ],
      en: [
        'cardinal-wings is an independent Go daemon providing a unified HTTP API interface for managing single nodes or entire Cardinal clusters without requiring direct SSH shell access.',
        'The daemon enforces strict constant-time Bearer token authentication with role-based access control (readonly / admin), per-IP/key rate limiting, comprehensive audit logging of administrative mutations, and live streaming of logs and interactive terminal sessions via Server-Sent Events (SSE).',
        'Includes an integrated, per-container SFTP server for secure file management without exposing host credentials.'
      ]
    },
    status: 'active-dev',
    statusLabel: {
      ru: 'Активная разработка · v0.5.x',
      en: 'Active Development · v0.5.x'
    },
    versionBadge: 'v0.5.20',
    license: 'AGPL-3.0-or-later',
    language: 'Go',
    technologies: ['Go', 'REST API', 'Server-Sent Events (SSE)', 'RBAC', 'SFTP Server', 'Prometheus Metrics'],
    ecosystemRole: 'api-daemon',
    links: {
      github: 'https://github.com/animesao/cardinal-wings'
    },
    architecture: {
      ru: 'Управляет локальным узлом через внутренний HTTP API `cardinal serve`, маршрутизирует запросы на удалённые ноды кластера по параметру `?node=<name>`, предоставляет потоковые SSE-каналы и SFTP.',
      en: 'Communicates with the local node via loopback `cardinal serve` HTTP API, routes cluster commands via `?node=<name>`, and exposes SSE streaming and embedded SFTP.'
    },
    commandExample: 'cardinal-wings --config /etc/cardinal-wings/config.toml\ncurl -H "Authorization: Bearer $KEY" http://localhost:8080/v1/system/info',
    features: [
      {
        title: { ru: 'Собственный REST API контракт', en: 'Custom REST API Contract' },
        description: { ru: 'Полноценные эндпоинты управления контейнерами, образами, сетями и кластером', en: 'Dedicated endpoints for container lifecycle, images, networks, and cluster nodes' },
        implemented: true
      },
      {
        title: { ru: 'Потоковый SSE-вывод', en: 'Real-Time SSE Streaming' },
        description: { ru: 'Стриминг логов в реальном времени и интерактивный терминальный ввод/вывод', en: 'Live event streaming, log follow, and interactive terminal input/output via SSE' },
        implemented: true
      },
      {
        title: { ru: 'Ролевая модель и аудит', en: 'Role-Based Access & Audit Log' },
        description: { ru: 'Разграничение прав readonly/admin и ведение ротируемого журнала wings-audit.jsonl', en: 'Readonly/admin permissions with rotated audit logging in wings-audit.jsonl' },
        implemented: true
      },
      {
        title: { ru: 'Встроенный SFTP для контейнеров', en: 'Integrated Per-Container SFTP' },
        description: { ru: 'Изолированный доступ к файловой системе контейнеров по SFTP на отдельном порту', en: 'Isolated filesystem access per container over SFTP on a dedicated port' },
        implemented: true
      }
    ],
    isFeatured: true
  },
  {
    id: 'cardinal-panel',
    slug: 'cardinal-panel',
    name: 'Cardinal Panel',
    role: {
      ru: 'Панель управления серверами и хостингом на Cardinal',
      en: 'Server & Container Control Panel on Cardinal'
    },
    tagline: {
      ru: 'Full-featured web control panel for servers and game hosting.',
      en: 'Full-featured web control panel for servers and game hosting.'
    },
    summary: {
      ru: 'Полнофункциональная веб-панель управления игровыми серверами и контейнерами на базе Nuxt 4, Vue 3, Drizzle ORM (SQLite / MySQL) и WebSocket-консоли, взаимодействующая с нодами через Cardinal Wings.',
      en: 'Full-featured web management dashboard for dedicated game servers and containers built with Nuxt 4, Vue 3, Drizzle ORM (SQLite / MySQL), and WebSocket terminal, communicating with nodes via Cardinal Wings.'
    },
    fullDescription: {
      ru: [
        'Cardinal Panel — это современная графическая панель управления серверами (включая Minecraft Paper, Fabric, BungeeCord, Discord-ботов и кастомные приложения), работающая поверх рантайма Cardinal через агент Cardinal Wings.',
        'Панель не взаимодействует с контейнерами хоста напрямую: управление происходит централизованно через REST API демона wings. Каждый сервер идентифицируется стабильным именем `srv-<uuid>`, что гарантирует сохранность данных и отсутствие привязки к случайным системным ID.',
        'Стек реализации: Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Drizzle ORM (поддержка SQLite из коробки и MySQL), WebSocket для интерактивной консоли, Monaco Editor для редактирования файлов конфигурации и двухфакторная аутентификация (2FA).'
      ],
      en: [
        'Cardinal Panel is a modern web control panel for managing game servers (Minecraft Paper, Fabric, BungeeCord, bots, and custom applications) running on Cardinal through the Cardinal Wings agent.',
        'The panel never accesses host containers directly: orchestration is handled via the Cardinal Wings REST API. Containers are tracked using deterministic identifiers (`srv-<uuid>`), eliminating migration drift and surviving container reinstalls.',
        'Implementation stack: Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Drizzle ORM (SQLite default with MySQL support), WebSocket for real-time console streaming, Monaco Editor for in-browser configuration editing, and 2FA authentication.'
      ]
    },
    status: 'active-dev',
    statusLabel: {
      ru: 'Активная разработка · v0.6.x',
      en: 'Active Development · v0.6.x'
    },
    versionBadge: 'v0.6.7',
    license: 'Apache-2.0',
    language: 'TypeScript',
    technologies: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'SQLite', 'MySQL', 'WebSocket', 'Monaco Editor'],
    ecosystemRole: 'control-plane',
    links: {
      github: 'https://github.com/animesao/cardinal-panel'
    },
    architecture: {
      ru: 'Браузер ──► Cardinal Panel (Nuxt, :3000) ──► Wings-нода (:8080) ──► Cardinal serve ──► Контейнер. Все консольные сессии, файлы и бэкапы изолированы и проходят через авторизованный API.',
      en: 'Browser ──► Cardinal Panel (Nuxt, :3000) ──► Wings Node (:8080) ──► Cardinal serve ──► Container. Real-time console, filesystem access, and backups stream through authenticated API boundaries.'
    },
    commandExample: 'curl -fsSL https://raw.githubusercontent.com/animesao/cardinal-panel/main/install.sh | sudo bash',
    features: [
      {
        title: { ru: 'WebSocket консоль в реальном времени', en: 'Real-Time WebSocket Console' },
        description: { ru: 'Интерактивный ввод команд и отображение цветных ANSI-логов через xterm/ansi-to-html', en: 'Interactive command dispatch and ANSI log streaming via WebSocket' },
        implemented: true
      },
      {
        title: { ru: 'Файловый менеджер и Monaco Editor', en: 'File Manager & Monaco Editor' },
        description: { ru: 'Управление файлами сервера, подсветка синтаксиса и безопасный SFTP', en: 'In-browser code editor with syntax highlighting, file upload, and SFTP bridge' },
        implemented: true
      },
      {
        title: { ru: 'Детерминированная адресация серверов', en: 'Deterministic Server Addressing' },
        description: { ru: 'Именование `srv-<uuid>`, сохраняющее конфигурацию при переустановке', en: 'Stable `srv-<uuid>` container naming surviving rebuilds and updates' },
        implemented: true
      },
      {
        title: { ru: 'Управление несколькими нодами', en: 'Multi-Node Cluster Management' },
        description: { ru: 'Подключение и мониторинг нескольких узлов Cardinal Wings через API', en: 'Orchestrating distributed nodes running Cardinal Wings through uniform API' },
        implemented: true
      }
    ],
    isFeatured: true
  },
  {
    id: 'cardinal-blueprints',
    slug: 'cardinal-blueprints',
    name: 'Cardinal Blueprints',
    role: {
      ru: 'Официальный реестр готовых шаблонов контейнеров',
      en: 'Official Ready-to-Deploy Container Blueprints Registry'
    },
    tagline: {
      ru: '27 ready-to-deploy blueprints for databases, web services, and game servers.',
      en: '27 ready-to-deploy blueprints for databases, web services, and game servers.'
    },
    summary: {
      ru: 'Каталог проверенных шаблонов контейнеров с автоматическим разрешением портов, переменных окружения и монтирования томов. Интегрирован напрямую в Cardinal CLI (cardinal blueprint list/install) и Cardinal Panel.',
      en: 'Curated registry of 27 container blueprints with automated port resolution, environment variables, and persistent volume management. Natively integrated with Cardinal CLI and Cardinal Panel.'
    },
    fullDescription: {
      ru: [
        'Cardinal Blueprints — это официальный реестр декларативных спецификаций контейнеров, разработанный специально для экосистемы Cardinal. Шаблоны позволяют разворачивать базы данных, веб-сервисы, инструменты мониторинга и игровые серверы одной командой.',
        'Каждый блюпринт содержит преднастроенные переменные окружения, рекомендации по ресурсам (CPU/RAM), правила проброса портов и монтирования томов для надёжного хранения данных.',
        'Включает категории: Базы данных (PostgreSQL 16, MySQL 8, MariaDB 11, MongoDB 7, Redis 7, ClickHouse, CouchDB), Игровые серверы (Minecraft, CS2, Rust, Palworld, Terraria, Valheim, Satisfactory), Веб-сервисы (Nginx, Caddy, Ghost, Nextcloud, FileBrowser, Node.js), Сеть и Мониторинг (WireGuard, AdGuard Home, Uptime Kuma, Grafana, TeamSpeak 3).'
      ],
      en: [
        'Cardinal Blueprints is the official curated container template registry designed specifically for the Cardinal ecosystem. Blueprints enable one-command deployment of databases, web applications, observability tools, and game servers.',
        'Each blueprint specifies validated environment variables, recommended resource limits (CPU/RAM), port mapping schemes, and persistent storage volume bindings.',
        'Covers categories: Databases (PostgreSQL 16, MySQL 8, MariaDB 11, MongoDB 7, Redis 7, ClickHouse, CouchDB), Game Servers (Minecraft, CS2, Rust, Palworld, Terraria, Valheim, Satisfactory), Web Services (Nginx, Caddy, Ghost, Nextcloud, FileBrowser, Node.js), Network & Monitoring (WireGuard, AdGuard Home, Uptime Kuma, Grafana, TeamSpeak 3).'
      ]
    },
    status: 'released',
    statusLabel: {
      ru: '27 шаблонов · Реестр активен',
      en: '27 blueprints · Active Registry'
    },
    versionBadge: '27 Blueprints',
    license: 'MIT',
    language: 'JSON / Shell',
    technologies: ['JSON Templates', 'OCI Containers', 'Cardinal CLI', 'Docker Hub', 'Shell'],
    ecosystemRole: 'blueprints',
    links: {
      github: 'https://github.com/cardinal-organization/cardinal-blueprints'
    },
    architecture: {
      ru: 'Декларативные JSON-манифесты с центральным registry.json, поддерживающие расширение сторонними репозиториями через cardinal blueprint repo add.',
      en: 'Declarative JSON manifests with centralized registry.json, supporting third-party registry extensions via cardinal blueprint repo add.'
    },
    commandExample: 'cardinal blueprint install postgres-16 --name db -y',
    features: [
      {
        title: {
          ru: '27 готовых шаблонов',
          en: '27 Pre-built Blueprints'
        },
        description: {
          ru: 'Базы данных, игровые серверы, веб-сервисы, VPN (WireGuard), мониторинг (Grafana, Uptime Kuma).',
          en: 'Databases, game servers, web platforms, VPN (WireGuard), observability (Grafana, Uptime Kuma).'
        },
        implemented: true
      },
      {
        title: {
          ru: 'CLI & Panel интеграция',
          en: 'CLI & Panel Integration'
        },
        description: {
          ru: 'Команды cardinal blueprint list / info / install / repo add и развёртывание в один клик в Cardinal Panel.',
          en: 'cardinal blueprint list / info / install / repo add CLI commands and one-click deployment in Cardinal Panel.'
        },
        implemented: true
      },
      {
        title: {
          ru: 'Авто-разрешение ресурсов и портов',
          en: 'Automated Resource & Port Resolution'
        },
        description: {
          ru: 'Интерактивный ввод паролей, проверка занятости портов и оверрайд CPU/RAM флагами при запуске.',
          en: 'Interactive secret prompts, port collision detection, and CLI resource overrides at install time.'
        },
        implemented: true
      },
      {
        title: {
          ru: 'Кастомные реестры',
          en: 'Custom Registry Support'
        },
        description: {
          ru: 'Возможность подключения сторонних реестров шаблонов через cardinal blueprint repo add.',
          en: 'Support for subscribing to external custom registries via cardinal blueprint repo add.'
        },
        implemented: true
      }
    ],
    isFeatured: true
  },
  {
    id: 'nexa',
    slug: 'nexa',
    name: 'Nexa',
    role: {
      ru: 'Независимая система управления пакетами, репозиториями и окружениями для Linux',
      en: 'Independent Linux package, repository, version, build, dependency & environment management system'
    },
    tagline: {
      ru: 'Не заменяет пакетный менеджер дистрибутива. Не требует Nix. Работает на любом Linux.',
      en: 'Does not replace your distro package manager. Does not require Nix. Runs on any Linux.'
    },
    summary: {
      ru: 'Самостоятельная система управления пакетами для Linux на Rust: Nix-бэкенд (повторное использование хранилища Nix, NAR-архивов и бинарных кэшей) и нативные бэкенды (apt, dnf, pacman, zypper, apk, xbps, portage), плюс Flatpak, Snap и AppImage. Надёжная модель разрешения, транзакционные профили с откатом, подписанные репозитории и TUF, CycloneDX SBOM в каждом релизе.',
      en: 'Independent Rust-based Linux package management system with a Nix backend (reusing the Nix store, NAR archives, and binary caches) and native backends (apt, dnf, pacman, zypper, apk, xbps, portage), plus Flatpak, Snap, and AppImage. Deterministic resolution, transactional profiles with rollback, signed repositories with TUF, and a CycloneDX SBOM in every release.'
    },
    fullDescription: {
      ru: [
        'Nexa — самостоятельная система управления пакетами, репозиториями, версиями, сборками, зависимостями и программными окружениями для Linux. Она не заменяет пакетный менеджер вашего дистрибутива и не требует Nix: на Debian она использует apt, на NixOS — Nix, а ядро системы независимо от дистрибутива, при этом каждый бэкенд является адаптером, реализующим один контракт.',
        'Движок опирается на декларативный манифест package.toml, подписанные каналы репозиториев, детерминированный резолвер с учётом конфликтов, транзакционные изменения профиля с откатом до предыдущего поколения и CLI, который Treats пользовательский профиль как полноценный объект первого класса.',
        'Каждый релиз включает архив с бинарным файлом и документацией, файл SHA-256, манифест проверки (SHA-256, размер, verdict file, собственная --version для каждого артефакта) и SBOM в формате CycloneDX, собранный из Cargo.lock. Артефакты публикуются как на GitHub Releases, так и как универсальные пакеты в GitHub Packages, а также как Docker-образ на ghcr.io/animesao/nexa.',
        'Проект находится в статусе pre-1.0 и считается незавершённым. В репозитории rust-toolchain.toml закреплён инструментарий 1.91.0, при этом для сборки достаточно Rust 1.85+. В CI на каждом пуше и теге запускаются fmt, check, test и clippy с -D warnings — это единственные контрольные точки качества, и в коде запрещён unsafe, unwrap вне тестов и подавление предупреждений.'
      ],
      en: [
        'Nexa is an independent package management system for Linux: a Nix backend that reuses the Nix store, NAR archives and binary caches, and a set of native backends that drive the package manager your distribution already ships (apt, dnf, pacman, zypper, apk, xbps, portage), plus optional Flatpak, Snap, and AppImage integration. It does not replace your distro\'s package manager and it does not need Nix — on Debian it can use apt, on NixOS it uses Nix, and the core is distribution-independent with each backend as a single-trait adapter.',
        'The engine rests on a declarative package.toml manifest, signed repository channels, a deterministic resolver with conflict awareness, transactional profile changes with rollback to the previous generation, and a CLI that treats the user profile as a first-class object.',
        'Every release ships a tarball with the nexa binary and documentation, a SHA-256 digest, a verification manifest (per artifact: SHA-256, size, file verdict, the artifact\'s own --version), and a CycloneDX SBOM generated from Cargo.lock. Artifacts are published both on GitHub Releases and as generic packages on GitHub Packages, and as a Docker image on ghcr.io/animesao/nexa.',
        'Nexa is pre-1.0 and incomplete. The pinned toolchain is 1.91.0 in rust-toolchain.toml; Rust 1.85 or newer is enough to build. CI runs fmt, check, test, and clippy with -D warnings on every push and tag — those four commands are the only quality gate, and the workspace denies unsafe_code, forbids unwrap outside tests, and suppresses no warnings.'
      ]
    },
    status: 'active-dev',
    statusLabel: {
      ru: 'Активная разработка · v0.1.x',
      en: 'Active Development · v0.1.x'
    },
    versionBadge: 'v0.1.4',
    license: 'Apache-2.0',
    language: 'Rust',
    technologies: ['Rust', 'Linux', 'Nix', 'TUF', 'ed25519', 'Package Management', 'Cross-distribution', 'SBOM', 'Semantic Versioning'],
    ecosystemRole: 'standalone',
    links: {
      github: 'https://github.com/animesao/nexa'
    },
    architecture: {
      ru: 'Пакетный манифест package.toml → подписанный репозиторий (HTTPS) → резолвер (версии, зависимости, конфликты) → план (подлежит просмотру, выполняется один раз) → транзакция (сначала сборка, потом переключение профиля) → поколение профиля с откатом. Бэкенд Nix скрыт за одним трейтом-адаптером; нативные бэкенды управляют системными менеджерами пакетов напрямую. Безопасность: ed25519-подписи, метаданные TUF (root/timestamp/snapshot/targets), канонический JSON, проверка архивов перед установкой.',
      en: 'package.toml manifest → signed repository index (HTTPS) → resolver (versions, dependencies, conflicts) → plan (reviewable, applied once) → transaction (build first, then profile switch) → profile generation with rollback. The Nix backend is hidden behind a single adapter trait; native backends drive system package managers directly. Security: ed25519 signatures, TUF metadata (root/timestamp/snapshot/targets), canonical JSON, and digest-pinned archive verification before any install.'
    },
    commandExample: 'nexa search browser\nnexa info firefox\nnexa install firefox\nnexa list\nnexa history\nnexa rollback --generation 3\nnexa verify\nnexa doctor\nnexa repo add mine https://packages.example.org/ --root-key <fingerprint>\nnexa sync mine',
    features: [
      {
        title: { ru: 'Независимость от дистрибутива', en: 'Distribution-Independent' },
        description: { ru: 'Не заменяет пакетный менеджер дистрибутива и не требует Nix: на Debian использует apt, на NixOS — Nix, ядро системы дистрибутивно-независимо', en: 'Does not replace the distro package manager and does not require Nix: uses apt on Debian, Nix on NixOS, with distribution-independent core' },
        implemented: true
      },
      {
        title: { ru: 'Nix как деталь реализации', en: 'Nix as an Implementation Detail' },
        description: { ru: 'Повторное использование хранилища Nix, NAR-архивов и бинарных кэшей поверх собственного слоя: манифесты package.toml, подписанные каналы, резолвер, транзакции и профили', en: 'Reuses the Nix store, NAR archives and binary caches on top of its own layer: package.toml manifests, signed channels, resolver, transactions, and profiles' },
        implemented: true
      },
      {
        title: { ru: 'Нативные бэкенды дистрибутивов', en: 'Native Distribution Backends' },
        description: { ru: 'apt+dpkg, dnf (и dnf5 по псевдониму), pacman, zypper, apk, xbps, portage — один каркас адаптера и одна таблица спецификаций; Argv только, блокировки сообщаются и никогда не удаляются, проверка привилегий до запуска', en: 'apt+dpkg, dnf (and dnf5 by alias), pacman, zypper, apk, xbps, portage — one adapter frame and one spec table; argv only, lock files reported and never removed, privilege checked before spawning' },
        implemented: true
      },
      {
        title: { ru: 'Поддержка Flatpak, Snap и AppImage', en: 'Flatpak, Snap & AppImage Support' },
        description: { ru: 'Flatpak только из пользовательских удалённых репозиториев (удалённое добавление запрещено), Snap сообщает о недоступности при не запущенном snapd, AppImage с проверкой контрольной суммы и хранением в каталоге пользователя', en: 'Flatpak only from user-configured remotes (no remote-add), Snap reported unavailable when snapd is not running, AppImage digest-verified and stored in the user\'s own directory' },
        implemented: true
      },
      {
        title: { ru: 'Детерминированный резолвер', en: 'Deterministic Resolver' },
        description: { ru: 'Полный порядок по восемнадцати документированным ключам с приоритетом доверия перед версией и тринадцатью типизированными причинами отклонения, чтобы ничего не терялось бесследно; --json с пояснением выбора', en: 'Total order over eighteen documented keys with trust compared before version and thirteen typed rejection reasons so nothing is dropped silently; --json explains the choice' },
        implemented: true
      },
      {
        title: { ru: 'Транзакционные профили и откат', en: 'Transactional Profiles & Rollback' },
        description: { ru: 'Построение плана, проверка и применение за одну транзакцию; неудачная сборка никогда не затрагивает профиль; история фиксирует все операции, включая завершившиеся неудачей; откат к любому предыдущему поколению', en: 'Plan construction, verification, and single-transaction apply; a failed build never touches the profile; history records every operation including failures; rollback to any prior generation' },
        implemented: true
      },
      {
        title: { ru: 'Подписанные репозитории и проверка артефактов', en: 'Signed Repositories & Artifact Verification' },
        description: { ru: 'HTTPS не равно подлинность: метаданные репозитория подписаны по TUF, артефакты привязаны к контрольным суммам внутри подписанных метаданных; первый раз Trust устанавливается явно через --root-key; верификация после установки через nexa verify', en: 'HTTPS is not authenticity: repository metadata is TUF-signed and artifacts are digest-pinned inside signed metadata; first-use trust established explicitly via --root-key; post-install verification via nexa verify' },
        implemented: true
      },
      {
        title: { ru: 'Мультиархитектурные релизы', en: 'Multi-Architecture Releases' },
        description: { ru: 'Статические бинарники для x86_64 и aarch64 в каждом релизе; скрипт установки поддерживает armv7l и ppc64le с предупреждением при отсутствии заранее собранных бинарников', en: 'Static binaries for x86_64 and aarch64 in every release; installer script supports armv7l and ppc64le with a warning when pre-built binaries are not available' },
        implemented: true
      },
      {
        title: { ru: 'Прозрачность цепочки поставок', en: 'Supply Chain Transparency' },
        description: { ru: 'SBOM в формате CycloneDX из Cargo.lock в каждом релизе, манифест проверки для каждого артефакта (SHA-256, размер, verdict file, собственная --version), CI-верификация релиза с повторной проверкой контрольной суммы и запуском nexa --version', en: 'CycloneDX SBOM from Cargo.lock in every release, per-artifact verification manifest (SHA-256, size, file verdict, the artifact\'s own --version), release verification CI that rechecks the tarball digest and runs nexa --version' },
        implemented: true
      },
      {
        title: { ru: 'Кросс-платформенная проверка в CI', en: 'Cross-Platform CI Coverage' },
        description: { ru: 'Статический бинарник проверяется внутри контейнеров Debian 12, Ubuntu 24.04, Fedora 40, Arch Linux, Alpine 3.20, openSUSE Tumbleweed, Void и Gentoo stage3; отдельный job парсит реальный вывод apt-cache и dpkg-query; aarch64 выполняется нативно на ubuntu-24.04-arm и внутри двух ARM-контейнеров', en: 'Static binary tested inside Debian 12, Ubuntu 24.04, Fedora 40, Arch Linux, Alpine 3.20, openSUSE Tumbleweed, Void, and Gentoo stage3 containers; a separate job parses real apt-cache and dpkg-query output; aarch64 executed natively on ubuntu-24.04-arm and inside two ARM containers' },
        implemented: true
      },
      {
        title: { ru: 'Документированный JSON-контракт CLI', en: 'Documented CLI JSON Contract' },
        description: { ru: 'Каждая команда принимает --json для машинно-читаемого вывода, --profile NAME для выбора профиля, --config PATH для чтения конкретного файла конфигурации; коды выхода стабильны: 0 — успех, 1 — исправимая проблема, 2 — неправильный вызов, 3 — внутренняя ошибка', en: 'Every command accepts --json for machine-readable output, --profile NAME to pick a profile, --config PATH to read a specific config file; exit codes are stable: 0 success, 1 a fixable problem, 2 a malformed invocation, 3 an internal failure' },
        implemented: true
      },
      {
        title: { ru: 'Пакетный бэкенд с маршрутизацией', en: 'Package Backend Routing' },
        description: { ru: 'nexa install, nexa upgrade и nexa remove выполняют изменение через менеджер, которому принадлежит пакет, а не всегда через транзакционный движок Nix; маршрутизатор выбирает бэкенд, идентификатор, возможности, привилегии и каждое отклонение с причиной', en: 'nexa install, nexa upgrade, and nexa remove perform a change through the manager that owns the package rather than always through the Nix transaction engine; the router chooses backend, identifier, capabilities, privilege, and every rejection with a reason' },
        implemented: true
      },
      {
        title: { ru: 'History, doctor, verify, clean', en: 'History, doctor, verify, clean' },
        description: { ru: 'nexa history показывает каждую операцию, включая завершившиеся неудачей; nexa doctor проверяет способность машины устанавливать что-либо; nexa verify проверяет, что пути хранилища ещё совпадают и профиль не дрейфует; nexa clean запускает сборку мусора бэкенда после предварительного списка', en: 'nexa history shows every operation including failures; nexa doctor checks whether the machine can install anything at all; nexa verify checks that store paths still match and the profile has not drifted; nexa clean runs the backend\'s garbage collection after listing what it would free' },
        implemented: true
      },
      {
        title: { ru: 'Системные команды NixOS', en: 'NixOS System Commands' },
        description: { ru: 'nexa system status / plan / generations / rebuild / rollback работают с поколениями NixOS по явно вызванной команде; бинарник не редактирует конфигурацию пользователя и не запускает пересборку без явного согласия', en: 'nexa system status / plan / generations / rebuild / rollback operate on NixOS generations on an explicitly invoked command; the binary does not edit the user\'s NixOS configuration and does not trigger a rebuild without explicit consent' },
        implemented: true
      }
    ],
    isFeatured: false
  },
  {
    id: 'animesao-site',
    slug: 'animesao-site',
    name: 'animesao.work.gd',
    role: {
      ru: 'Персональный сайт и технический журнал',
      en: 'Personal Portfolio & Engineering Journal'
    },
    tagline: {
      ru: 'Открытый исходный код портфолио на Nuxt 4, Vue 3 и Tailwind CSS 4',
      en: 'Open-source portfolio codebase built with Nuxt 4, Vue 3, and Tailwind CSS 4'
    },
    summary: {
      ru: 'Архитектурный каркас персонального сайта: статическая генерация (SSG) на Nitro, полная локализация RU/EN, централизованный слой данных, интерактивный терминал и технические заметки.',
      en: 'Architectural foundation of animesao personal portfolio: Nitro SSG static prerender, full RU/EN i18n localization, centralized data layer, interactive terminal, and deep technical notes.'
    },
    fullDescription: {
      ru: [
        'Сайт спроектирован с упором на производительность, типографику в стиле кибернетического минимализма и соответствие соглашениям Nuxt 4.',
        'Все данные о проектах, ссылках и стеке строго разделены от представления и хранятся в модуле app/data/. Перед сборкой скрипт sync-versions автоматически опрашивает локальные репозитории и релизы GitHub.',
        'Исходный код полностью открыт под лицензией MIT и доступен для изучения и повторного использования.'
      ],
      en: [
        'The portfolio is engineered around performance, cyber-minimalist typography, and strict adherence to Nuxt 4 directory conventions.',
        'All project, link, and tech stack records are decoupled from presentation inside app/data/. The pre-build sync-versions script automatically resolves local repository tags and GitHub release tags.',
        'The codebase is published under the open-source MIT License for community study.'
      ]
    },
    status: 'released',
    statusLabel: {
      ru: 'Релиз v1.0',
      en: 'Released v1.0'
    },
    versionBadge: 'v1.0.0',
    license: 'MIT',
    language: 'TypeScript',
    technologies: ['Nuxt 4', 'Vue 3', 'Tailwind CSS 4', 'TypeScript', 'Nitro SSG'],
    ecosystemRole: 'standalone',
    links: {
      github: 'https://github.com/animesao/animesao.github.io',
      website: 'https://animesao.work.gd'
    },
    architecture: {
      ru: 'Nuxt 4 static prerender (Nitro), i18n маршрутизация, нативные <dialog:modal> компоненты, Tailwind CSS 4 с аппаратными анимациями.',
      en: 'Nuxt 4 static prerender (Nitro), i18n routing, native <dialog:modal> primitives, and Tailwind CSS 4 with compositor-bound animations.'
    },
    commandExample: 'pnpm run generate',
    features: [
      {
        title: { ru: 'Статическая генерация (SSG)', en: 'Static Site Generation (SSG)' },
        description: { ru: 'Предрендер статических страниц без зависимости от Node.js рантайма в продакшене', en: 'Prerendered static pages with zero runtime Node.js dependency in production' },
        implemented: true
      },
      {
        title: { ru: 'Интерактивное модальное окно лицензий', en: 'Interactive License Modal' },
        description: { ru: 'Нативный <dialog> с матрицей прав, условий и переключением лицензий проектов', en: 'Native <dialog> with permissions matrix and live license switching' },
        implemented: true
      },
      {
        title: { ru: 'Технический журнал заметок', en: 'Engineering Notes Journal' },
        description: { ru: 'Глубокий разбор архитектуры связки Cardinal Panel & Wings, cgroups v2 и рантайма на Go', en: 'In-depth analysis of Cardinal Panel & Wings, cgroups v2, and Go runtime' },
        implemented: true
      }
    ],
    isFeatured: false
  }
]
