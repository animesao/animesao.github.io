export interface NoteSection {
  title?: {
    ru: string
    en: string
  }
  content: {
    ru: string
    en: string
  }
  code?: {
    language: string
    snippet: string
    caption?: string
  }
  callout?: {
    ru: string
    en: string
  }
}

export interface NoteItem {
  id: string
  slug: string
  title: {
    ru: string
    en: string
  }
  summary: {
    ru: string
    en: string
  }
  category: {
    ru: string
    en: string
  }
  date: string
  readTime: {
    ru: string
    en: string
  }
  tags: string[]
  relatedProjectSlug: string
  relatedProjectLabel: {
    ru: string
    en: string
  }
  badge?: {
    ru: string
    en: string
  }
  externalUrl?: string
  externalLabel?: {
    ru: string
    en: string
  }
  takeaways: {
    ru: string[]
    en: string[]
  }
  sections: NoteSection[]
}

export const notesData: NoteItem[] = [
  {
    id: 'cardinal-v2-5-0-release',
    slug: 'cardinal-v2-5-0-release',
    title: {
      ru: 'Вышел Cardinal v2.5.0: каналы установки stable/dev, закрытие аудита безопасности и переписанная документация',
      en: 'Cardinal v2.5.0 Released: stable/dev Installer Channels, Security Audit Remediation, and Rewritten Docs'
    },
    summary: {
      ru: 'Разбор всех изменений в github.com/animesao/cardinal от v2.4.13 до v2.5.0 (29 коммитов, 174 файла): релизы v2.4.14, v2.4.15 и v2.5.0, Go 1.26.11, memfd exec-helper, mTLS для кластера, per-container network policy, потоковое V3-шифрование бэкапов и переименование snap в cardinal-cli.',
      en: 'Full breakdown of changes in github.com/animesao/cardinal from v2.4.13 to v2.5.0 (29 commits, 174 files): releases v2.4.14, v2.4.15, and v2.5.0, Go 1.26.11, memfd exec-helper, cluster mTLS, per-container network policy, streaming V3 backup encryption, and snap rename to cardinal-cli.'
    },
    category: {
      ru: 'Новости релизов',
      en: 'Release News'
    },
    badge: {
      ru: 'НОВОЕ · v2.5.0',
      en: 'NEW · v2.5.0'
    },
    date: '2026-12-07',
    readTime: {
      ru: '6 мин чтения',
      en: '6 min read'
    },
    tags: ['Cardinal', 'Release', 'v2.5.0', 'Security', 'Go 1.26.11', 'Installers', 'Packaging'],
    relatedProjectSlug: 'cardinal',
    relatedProjectLabel: {
      ru: 'Смотреть Cardinal Runtime',
      en: 'Explore Cardinal Runtime'
    },
    externalUrl: 'https://github.com/animesao/cardinal/releases/tag/v2.5.0',
    externalLabel: {
      ru: 'Релиз v2.5.0 на GitHub',
      en: 'View v2.5.0 on GitHub'
    },
    takeaways: {
      ru: [
        'В v2.5.0 (2026-12-07) нет изменений Go-кода относительно v2.4.15 — релиз полностью привёл в порядок README, документацию, форматы артефактов и snap-пакет `cardinal-cli`.',
        'В v2.4.15 (2026-12-07) закрыты находки аудита безопасности v2.4.14: host-owned `memfd` для `exec-helper`, обязательный API-токен `cardinal serve`, запрет plaintext HTTP для `/cluster/*` (403) + mTLS, V3 AES-GCM бэкапы с HMAC-SHA256 и переход на Go 1.26.11.',
        'Появились каналы установки `stable` и `dev` в `install.sh` (Linux) и `install.ps1` (Windows) с фиксацией коммита, а `scripts/version.sh` теперь формирует точные версии бинарников по ветке.',
        'Исправлен pull с Docker Hub в строгом режиме allowlist (`validateTokenRealm` + `validateRedirectURL` для CDN), а `v2.4.14` (2026-11-08) усилил изоляцию healthcheck, `cardinal cp` и защиту от symlink traversal.'
      ],
      en: [
        'v2.5.0 (2026-12-07) contains no Go runtime changes beyond v2.4.15 — it focuses on rewriting README, fixing packaging metadata, correcting release format docs, and renaming the snap package to `cardinal-cli`.',
        'v2.4.15 (2026-12-07) remediated the v2.4.14 security audit: host-owned `memfd` `exec-helper`, mandatory `cardinal serve` token, plaintext rejection on `/cluster/*` (403) with mTLS, streaming V3 AES-GCM backups with HMAC-SHA256, and Go 1.26.11.',
        'Added `stable` and `dev` installer channels in `install.sh` (Linux) and `install.ps1` (Windows) with commit pinning, plus branch-aware binary version strings via `scripts/version.sh`.',
        'Fixed Docker Hub pulls in strict allowlist mode (`validateTokenRealm` + CDN `validateRedirectURL`), building on v2.4.14 (2026-11-08) hardening for healthchecks, `cardinal cp`, and symlink traversal protection.'
      ]
    },
    sections: [
      {
        title: {
          ru: '1. Обзор обновлений: от v2.4.13 до v2.5.0',
          en: '1. Release Timeline: From v2.4.13 to v2.5.0'
        },
        content: {
          ru: 'С момента версии v2.4.13 (28 октября 2026) в репозитории github.com/animesao/cardinal вышли три последовательных релиза: v2.4.14 (8 ноября), крупный v2.4.15 (7 декабря) и актуальный v2.5.0 (7 декабря). Суммарно диапазон v2.4.13...v2.5.0 включает 29 коммитов и затрагивает 174 файла. Ветка develop полностью синхронизирована с main.',
          en: 'Since v2.4.13 (October 28, 2026), github.com/animesao/cardinal shipped three consecutive releases: v2.4.14 (November 8), the major v2.4.15 update (December 7), and v2.5.0 (December 7). Together, v2.4.13...v2.5.0 spans 29 commits across 174 changed files, with develop fully synced to main.'
        },
        callout: {
          ru: 'Важная деталь из CHANGELOG: в самом v2.5.0 нет изменений Go-кода относительно v2.4.15. Поведение рантайма идентично v2.4.15 — релиз v2.5.0 закрепляет обновлённую документацию, упаковку snap и точный список публикуемых форматов.',
          en: 'Important note from CHANGELOG: v2.5.0 introduces no Go code changes beyond v2.4.15. Runtime behavior matches v2.4.15; this release updates packaging, documentation, and version markers.'
        }
      },
      {
        title: {
          ru: '2. Что изменилось в v2.5.0: документация, форматы и cardinal-cli',
          en: '2. What Changed in v2.5.0: Docs, Release Formats & cardinal-cli'
        },
        content: {
          ru: 'В v2.5.0 полностью переписан README и выверен по реальному коду cmd/ и internal/: исправлены примеры флагов запуска (-n и -e вместо неподдерживаемых --name и --env; длинные формы --image, --cmd, --workdir, --network, --memory, --cpus), добавлен полный справочник команд, флагов cardinal run, полей cardinal.toml и переменных окружения. Также уточнён статус seccomp/apparmor: встроенный seccomp-профиль применяется к каждому контейнеру, а пользовательские --seccomp-profile и --apparmor-profile явно отклоняются при старте вместо тихого игнорирования. Snap-пакет переименован в cardinal-cli (имя зарегистрировано в Snap Store, алиас cardinal удалён, версия читается из VERSION через adopt-info, сборка на Go 1.26.11), а из install-snap.md и running.md (RU/EN) убраны ошибочные упоминания о публикации .snap в GitHub Releases — сейчас snap собирается из исходников через snapcraft.',
          en: 'v2.5.0 rewrites README.md from scratch against the actual cmd/ and internal/ code: examples now use supported run flags (-n and -e instead of invalid --name/--env, plus --image, --cmd, --workdir, --network, --memory, --cpus), accompanied by complete references for commands, cardinal run flags, cardinal.toml fields, and environment variables. The security table clarifies that the built-in seccomp filter applies to every container while custom --seccomp-profile and --apparmor-profile flags are explicitly refused on startup rather than silently ignored. The snap package was renamed to cardinal-cli (registered on the Snap Store, removing the cardinal alias, deriving version from VERSION via adopt-info, pinned to Go 1.26.11), and install-snap.md / running.md (EN/RU) now accurately note that .snap files are not attached to GitHub Releases yet.'
        },
        code: {
          language: 'txt',
          caption: 'Фактические артефакты релиза v2.5.0 на GitHub Releases',
          snippet: `Native packages (amd64 & arm64):
  cardinal_2.5.0_{amd64,arm64}.deb
  cardinal_2.5.0_{amd64,arm64}.rpm
  cardinal_2.5.0_{amd64,arm64}.pkg.tar.zst
  cardinal_2.5.0_{amd64,arm64}.apk

Archives & AppImage:
  cardinal_2.5.0_linux_{amd64,arm64}.tar.gz
  cardinal_2.5.0_amd64.AppImage (+ .sha256)

Checksums & Signatures:
  cardinal_2.5.0_checksums.txt
  SHA256SUMS.txt + SHA256SUMS.txt.bundle (cosign)`
        }
      },
      {
        title: {
          ru: '3. Каналы установки stable / dev и версии бинарников (v2.4.15)',
          en: '3. stable / dev Installer Channels & Binary Versioning (v2.4.15)'
        },
        content: {
          ru: 'Установщики для Linux (install.sh) и Windows (install.ps1) получили поддержку двух каналов — stable и dev. Канал stable выбран по умолчанию (включая неинтерактивные запуски в CI и cron) и ставит последний подписанный релиз из main. Канал dev собирает ветку develop из исходников с зафиксированным тулчейном Go (install.sh проверяет SHA-256 архива) и не подписывается. При необходимости можно закрепить конкретный 40-символьный коммит через CARDINAL_SOURCE_COMMIT или -SourceCommit. Параллельно добавлен скрипт scripts/version.sh: релизные теги печатают v2.5.0, сборки из develop — v<VERSION>-dev+<sha7>, а остальные ветки — v<VERSION>+<sha7> вместо прежнего имени ветки.',
          en: 'Both the Linux (install.sh) and Windows (install.ps1) installers now support stable and dev channels. The default stable channel (also chosen automatically in non-interactive CI/cron sessions) installs the latest signed release from main. The dev channel builds the develop branch from source using a pinned Go toolchain (with SHA-256 verification in install.sh) and is unsigned. Specific 40-hex commits can be pinned via CARDINAL_SOURCE_COMMIT or -SourceCommit. Alongside this, scripts/version.sh gives binaries accurate branch-aware version strings: tag builds report v2.5.0, develop builds report v<VERSION>-dev+<sha7>, and other branches report v<VERSION>+<sha7>.'
        },
        code: {
          language: 'bash',
          caption: 'Установка stable / dev на Linux и Windows',
          snippet: `# Linux: stable (последний подписанный релиз, без интерактивного вопроса)
curl -fsSL https://raw.githubusercontent.com/animesao/cardinal/main/install.sh | sudo CARDINAL_CHANNEL=stable bash

# Linux: dev (сборка develop из исходников)
curl -fsSL https://raw.githubusercontent.com/animesao/cardinal/main/install.sh | sudo CARDINAL_CHANNEL=dev bash

# Linux: фиксация конкретного коммита develop
curl -fsSL https://raw.githubusercontent.com/animesao/cardinal/main/install.sh | sudo CARDINAL_CHANNEL=dev CARDINAL_SOURCE_COMMIT=<40-hex> bash

# Windows PowerShell (сборка CLI из исходников)
.\\install.ps1 -Channel dev
.\\install.ps1 -Channel stable -SourceCommit <40-hex>`
        }
      },
      {
        title: {
          ru: '4. Закрытие аудита безопасности v2.4.14 и переход на Go 1.26.11',
          en: '4. Security Audit Remediation & Go 1.26.11 Upgrade'
        },
        content: {
          ru: 'Самый крупный инженерный блок вошёл в v2.4.15 (коммит 2de02be) — комплексное закрытие находок аудита безопасности v2.4.14 и обновление Go до 1.26.11 (закрывает уязвимости net/http и утилиты go по данным govulncheck). Все 13 Go-пакетов прошли go test ./... -count=1, а затронутые пакеты (включая internal/container) — go test -race.',
          en: 'The largest engineering milestone shipped in v2.4.15 (commit 2de02be), addressing the v2.4.14 security audit findings across runtime, networking, cluster RPC, registries, backups, and auditing, while bumping the toolchain to Go 1.26.11 (picking up net/http and go command fixes flagged by govulncheck). All 13 Go packages passed go test ./... -count=1, with go test -race passing across changed packages including internal/container.'
        },
        code: {
          language: 'txt',
          caption: 'Ключевые изменения безопасности в v2.4.15',
          snippet: `Runtime & Sandboxing:
  • exec-helper запускается из host-owned memfd (fail-closed); используется для top, cp и healthcheck
  • Заблокированы mknod/mknodat и CAP_MKNOD (seccomp + dangerous-cap gate)
  • RUN-шаги билдера работают в песочнице с исправленным порядком сброса capabilities
  • Обязательный cgroups v2, дефолтный лимит 512 PID, сериализация start/prune
  • Убраны авто-мутации UFW и IP forwarding из blueprint и network

Network, API & Cluster:
  • Per-container --network-policy на отдельной veth-цепочке до запуска init
  • Блокировка metadata/loopback и link-local egress на пользовательских мостах
  • Удалён неиспользуемый глобальный default-deny путь (internal/network/segmentation.go)
  • cardinal serve не запускается без API-токена (включая loopback)
  • /cluster/* отклоняет plaintext HTTP с 403 (HIGH-07); кластерный RPC требует mTLS
  • Ограниченные буферы exec/логов, rate limiter и сериализованный скейлинг FaaS

Registry, Backups & Audit:
  • validateTokenRealm (включая auth.docker.io) — исправлен pull с Docker Hub в strict mode
  • validateRedirectURL — разрешены CDN-редиректы, запрещены небезопасные схемы/порты/внутренние IP
  • Бэкапы: обязательный HMAC-SHA256 sidecar на restore (--allow-unverified как escape hatch)
  • Потоковое V3 чанковое шифрование AES-GCM с индексным AAD (legacy V2 читается)
  • cardinal backup verify теперь возвращает exit code 1 при сбое проверки
  • Аудит-лог lifecycle-событий (CARDINAL_AUDIT_LOG=1 для CLI, ретеншен 30 дней)
  • Проверка keyless cosign-подписей (scripts/verify-release.sh) и SHA-pinned GitHub Actions`
        },
        callout: {
          ru: 'Известное ограничение v2.4.15 / v2.5.0: на GitHub-hosted E2E runner-ах хост отклоняет read-only перемонтирование /proc/sys и /sys. Сейчас перемонтирование выполняется в режиме best-effort: контейнер запускается, а в лог выводится предупреждение с указанием пути.',
          en: 'Known limitation in v2.4.15 / v2.5.0: on GitHub-hosted E2E runners, read-only remounts of /proc/sys and /sys are refused by the host. Remounting is currently best-effort: the container starts and logs a warning naming the affected path.'
        }
      },
      {
        title: {
          ru: '5. Что было усилено ранее в v2.4.14 (2026-11-08)',
          en: '5. Earlier Isolation Hardening in v2.4.14 (2026-11-08)'
        },
        content: {
          ru: 'Промежуточный релиз v2.4.14 заложил основу для изоляции вспомогательных операций: execHealthcheck (internal/container/start.go) был переведён на exec-helper с context.WithTimeout, сброшенными capabilities и очищенным окружением демона; CopyFromContainer и CopyToContainer (internal/container/cp.go) получили непривилегированное выполнение через exec-helper для защиты от подменённых /bin/tar и /bin/sh внутри контейнера; в InitContainer (internal/container/init.go) рекурсивные Chown/Chmod для томов стали явно пропускать символические ссылки, блокируя symlink traversal за пределы смонтированного тома.',
          en: 'The preceding v2.4.14 release hardened helper execution paths: execHealthcheck (internal/container/start.go) began routing through exec-helper with context.WithTimeout, dropped capabilities, and sanitized daemon environment variables; CopyFromContainer and CopyToContainer (internal/container/cp.go) moved to unprivileged capability-dropped execution to protect hosts from tampered container /bin/tar or /bin/sh binaries; and InitContainer (internal/container/init.go) started skipping symlinks during recursive volume Chown/Chmod operations to prevent traversal escapes.'
        }
      },
      {
        title: {
          ru: '6. Быстрое обновление и актуальный синтаксис запуска',
          en: '6. Upgrading & Verified Run Syntax'
        },
        content: {
          ru: 'Обновить уже установленный узел на v2.5.0 можно встроенной командой cardinal update (проверяет подпись манифеста) или через скрипт install.sh. В качестве напоминания ниже — актуальный пример запуска контейнера с верными флагами из README v2.5.0 (используйте -n вместо --name и свободный порт хоста, так как :8080 зарезервирован за cardinal-wings).',
          en: 'Existing hosts can upgrade to v2.5.0 using the built-in cardinal update command (which verifies signed release manifests) or by re-running install.sh. Below is a verified example matching the v2.5.0 README syntax (use -n rather than --name, and avoid :8080 when cardinal-wings is running on the host).'
        },
        code: {
          language: 'bash',
          caption: 'Обновление узла и проверка версии',
          snippet: `# Обновление установленного бинарника
sudo cardinal update

# Проверка версии и готовности ядра Linux
cardinal version
cardinal doctor

# Пример запуска с актуальными флагами v2.5.0
cardinal run -d \\
  --restart always \\
  -n web \\
  -p 8081:80 \\
  --memory 512m --cpus 1 \\
  nginx:alpine`
        }
      }
    ]
  },
  {
    id: 'panel-wings-architecture',
    slug: 'panel-wings-architecture',
    title: {
      ru: 'Архитектура связки Cardinal Panel и Cardinal Wings: от браузерного терминала до cgroups v2',
      en: 'Cardinal Panel & Cardinal Wings Architecture: From In-Browser Terminal to cgroups v2'
    },
    summary: {
      ru: 'Глубокий технический разбор многоуровневой архитектуры: разделение веб-контроллера (Nuxt 4 + Drizzle) и нодового демона на Go, проксирование WebSocket, потоковые логи через SSE и детерминированная адресация srv-<uuid>.',
      en: 'An in-depth technical analysis of multi-tier architecture: decoupling the Nuxt 4 + Drizzle control plane from the Go node daemon, WebSocket proxying, SSE log streams, and deterministic srv-<uuid> addressing.'
    },
    category: {
      ru: 'Архитектура & Системы',
      en: 'Architecture & Systems'
    },
    date: '2026-10-29',
    readTime: {
      ru: '7 мин чтения',
      en: '7 min read'
    },
    tags: ['Cardinal', 'Go', 'Nuxt 4', 'WebSockets', 'SSE', 'SFTP', 'cgroups v2'],
    relatedProjectSlug: 'cardinal-panel',
    relatedProjectLabel: {
      ru: 'Смотреть Cardinal Panel',
      en: 'Explore Cardinal Panel'
    },
    takeaways: {
      ru: [
        'Панель не имеет прямого доступа к сокету хоста: взаимодействие с узлами происходит строго по защищённому REST API Wings.',
        'Использование детерминированного префикса `srv-<uuid>` устраняет необходимость синхронизировать случайные хэши контейнеров при переустановках.',
        'Потоковый вывод ANSI-логов в браузер организован через Server-Sent Events (SSE), а интерактивный TTY-терминал — через защищённый WebSocket-мост.',
        'Встроенный SFTP-сервер в демоне Wings chroot-изолирует сессию в каталог тома конкретного сервера.'
      ],
      en: [
        'The panel never accesses the host runtime directly: all node interactions are scoped through Wings authenticated REST boundaries.',
        'Deterministic `srv-<uuid>` container naming eliminates database desynchronization during server rebuilds.',
        'ANSI log follow streams use Server-Sent Events (SSE), while interactive PTY sessions run across authenticated WebSocket proxies.',
        'The embedded SFTP daemon in Wings enforces strict per-container chroot boundaries into target volume directories.'
      ]
    },
    sections: [
      {
        title: {
          ru: '1. Топология и разделение ответственности',
          en: '1. Multi-Tier Topology & Decoupling'
        },
        content: {
          ru: 'При проектировании панели управления серверами (PaaS / Game Server Hosting) критически важно не связывать веб-интерфейс напрямую с системными сокетами контейнерного рантайма на хосте. В Cardinal эта задача решена через строгое трёхуровневое разделение: пользовательский браузер взаимодействует только с Nuxt 4 веб-панелью, панель опрашивает агент Cardinal Wings на целевом сервере, а Wings локально управляет процессами через Cardinal.',
          en: 'When designing a server hosting control plane, directly exposing container runtime sockets to the web layer introduces massive attack surfaces. Cardinal adopts a strict three-tier decoupling: browsers interact exclusively with the Nuxt 4 panel, the panel orchestrates remote nodes via Cardinal Wings, and Wings invokes local Cardinal runtime primitives.'
        },
        code: {
          language: 'txt',
          caption: 'Топология сетевых потоков Cardinal Ecosystem',
          snippet: `[ Browser (Client) ]
        │  HTTPS (:443) / WSS (WebSocket Terminal)
        ▼
[ Cardinal Panel (Nuxt 4 + Drizzle ORM) ]  :3000
        │  Bearer Auth · Multi-Node Routing
        ▼
[ Cardinal Wings Daemon (Go) ]  :8080 (REST + SSE) · :2022 (SFTP)
        │  Loopback IPC / HTTP
        ▼
[ Cardinal Runtime (serve) ]  ~5 MB Go Static Binary
        │  clone(2) · setns(2) · pivot_root · cgroups v2
        ▼
[ Isolated Linux Containers (Namespaces + OverlayFS) ]`
        }
      },
      {
        title: {
          ru: '2. Детерминированная адресация: паттерн `srv-<uuid>`',
          en: '2. Deterministic Addressing: The `srv-<uuid>` Pattern'
        },
        content: {
          ru: 'Традиционные панели часто сохраняют в базе данных сгенерированный рантаймом хэш контейнера (например, a1b2c3d4...). При переустановке сервера (reinstall), обновлении базового образа или аварийном падении хэш меняется, что приводит к рассинхронизации состояния. В связке Panel + Wings контейнер всегда адресуется стабильным именем вида `srv-<server-uuid>`. Демон Wings содержит внутренний резолвер (`resolve.go`), сопоставляющий UUID сервера с живым процессом Cardinal. Панели не требуется мигрировать базу данных при пересоздании контейнера.',
          en: 'Traditional orchestration panels persist runtime-generated container IDs in the primary database. Upon server reinstallation or image re-pulling, these IDs mutate, causing state desynchronization. In the Panel + Wings architecture, containers use a deterministic naming scheme: `srv-<server-uuid>`. Wings incorporates an internal lookup resolver (`resolve.go`) that dynamically matches server UUIDs to live Cardinal runtime descriptors, surviving rebuilds with zero database migrations.'
        },
        code: {
          language: 'go',
          caption: 'cardinal-wings/internal/resolver/resolve.go snippet',
          snippet: `// ResolveContainer converts panel server reference to Cardinal container ID
func (r *Resolver) Resolve(serverRef string) (*ContainerMeta, error) {
    if !strings.HasPrefix(serverRef, "srv-") {
        serverRef = "srv-" + serverRef
    }
    container, err := r.cardinalClient.Inspect(serverRef)
    if err != nil {
        return nil, fmt.Errorf("server %s not found on this node: %w", serverRef, err)
    }
    return container, nil
}`
        }
      },
      {
        title: {
          ru: '3. Потоковый вывод логов и интерактивный терминал',
          en: '3. Streaming Logs & Interactive PTY Terminal'
        },
        content: {
          ru: 'Передача консольного вывода делится на два сценария: чтение архивных и свежих логов, а также интерактивный ввод команд (exec TTY). Для логов Wings предоставляет HTTP эндпоинт с Server-Sent Events (SSE): браузер подписывается на поток, экономя системные ресурсы по сравнению с постоянным polling-опросом. Для интерактивной консоли панель поднимает WebSocket-соединение с Wings, проксируя сырой TTY-поток напрямую в библиотеку xterm.js с поддержкой цветных ANSI-последовательностей.',
          en: 'Console streaming is partitioned into two distinct primitives: continuous log following and interactive PTY execution. For stdout/stderr tracking, Wings exposes an SSE endpoint, streaming new lines with minimal network overhead compared to polling. For interactive terminals, the panel bridges browser WebSockets directly to Wings PTY execution sockets, feeding raw ANSI sequences into xterm.js.'
        },
        callout: {
          ru: 'Важное преимущество: панель не раскрывает внутренний IP-адрес демона Wings конечному пользователю. Все WebSocket-сессии проксируются через защищённый внутренний маршрут панели.',
          en: 'Key security guarantee: the panel never exposes private node Wings IP addresses to clients. All WebSocket sessions are authenticated and proxied through internal backend routes.'
        }
      },
      {
        title: {
          ru: '4. Изолированный SFTP-сервер на порту :2022',
          en: '4. Embedded Chrooted SFTP Server on Port :2022'
        },
        content: {
          ru: 'Управление конфигурационными файлами серверов (например, server.properties для Minecraft или postgresql.conf) требует безопасного файлового доступа. Вместо запуска системного OpenSSH-сервера хоста, демон Cardinal Wings содержит встроенную реализацию SFTP-сервера на Go. При авторизации пользователя Wings валидирует права доступа к конкретному серверу и выполняет строгий chroot в директорию тома контейнера, предотвращая выход за пределы папки сервера.',
          en: 'Managing server configurations (such as server.properties or config.toml) demands secure filesystem operations. Rather than spawning host-level OpenSSH processes, Wings embeds a native Go SFTP daemon listening on port :2022. During handshake, Wings verifies server credentials and strictly chroots the SFTP session to the server volume directory, preventing directory traversal.'
        },
        code: {
          language: 'bash',
          caption: 'Подключение к серверу через SFTP',
          snippet: `# Подключение через стандартный SFTP-клиент
sftp -P 2022 admin.srv-7f8a9b2c@node1.example.com

# Внутренняя структура директории контейнера в Cardinal:
/var/lib/cardinal/containers/srv-7f8a9b2c/
├── config.json          # OCI спецификация процесса и cgroups v2
├── rootfs/              # Смонтированный OverlayFS слой
└── data/                # Персистентный том сервера (SFTP chroot root)`
        }
      },
      {
        title: {
          ru: '5. Модель безопасности: Scoped Bearer Tokens и Loopback',
          en: '5. Security Model: Scoped Bearer Tokens and Loopback'
        },
        content: {
          ru: 'Демон Wings по умолчанию слушает локальный интерфейс (loopback) либо защищается внешним mTLS/Nginx прокси. Доступ к API защищён ролевой моделью токенов (Read-Only, Operator, Node Admin). Это гарантирует, что даже в случае компрометации отдельного сервера злоумышленник не получит доступ к управляющему рантайму хоста.',
          en: 'Wings defaults to loopback or mTLS-protected ingress. API endpoints require scoped Bearer authorization tokens (Read-Only, Operator, Node Admin), ensuring that compromised containers cannot access host-level control planes.'
        }
      }
    ]
  },
  {
    id: 'daemonless-runtime-principles',
    slug: 'daemonless-runtime-principles',
    title: {
      ru: 'Принципы daemonless рантайма: почему Cardinal не требует постоянного фонового сервиса',
      en: 'Principles of a Daemonless Runtime: Why Cardinal Requires No Background Service'
    },
    summary: {
      ru: 'Почему архитектура без демона эффективнее для контейнерных нагрузок: прямое использование clone(2), cgroups v2, OverlayFS и освобождение системных ресурсов сразу после старта контейнера.',
      en: 'Why a daemonless runtime is superior for lean container workloads: direct clone(2) execution, cgroups v2 resource accounting, OverlayFS, and zero idle memory footprint.'
    },
    category: {
      ru: 'Низкоуровневые системы',
      en: 'Systems Programming'
    },
    date: '2026-10-28',
    readTime: {
      ru: '5 мин чтения',
      en: '5 min read'
    },
    tags: ['Linux', 'Go', 'Containers', 'Namespaces', 'OverlayFS', 'cgroups v2'],
    relatedProjectSlug: 'cardinal',
    relatedProjectLabel: {
      ru: 'Смотреть Cardinal Runtime',
      en: 'Explore Cardinal Runtime'
    },
    takeaways: {
      ru: [
        'Традиционные рантаймы тратят память хоста на непрерывно работающие root-демоны (dockerd / containerd).',
        'Cardinal настраивает изоляцию (PID, Mount, Net, UTS, IPC), монтирует OverlayFS, применяет лимиты cgroups v2 и завершает управляющий процесс.',
        'Изолированные контейнеры продолжают работать под управлением стандартного ядра Linux (init / systemd).',
        'Динамическое добавление портов (`cardinal port add/rm`) работает через манипуляцию iptables/nftables без перезапуска контейнера.'
      ],
      en: [
        'Traditional runtimes consume host memory on persistent root daemons (dockerd / containerd).',
        'Cardinal configures namespaces, mounts OverlayFS, binds cgroups v2 controllers, and cleanly exits.',
        'Containers continue execution under the supervision of the Linux kernel directly.',
        'Dynamic port assignment (`cardinal port add/rm`) modifies nftables/iptables without container restarts.'
      ]
    },
    sections: [
      {
        title: {
          ru: '1. Проблема постоянного демона в традиционных рантаймах',
          en: '1. The Overhead of Persistent Runtime Daemons'
        },
        content: {
          ru: 'В классической архитектуре Docker или containerd на сервере непрерывно запущен фоновый сервис (daemon), потребляющий от 50 до 150 МБ оперативной памяти даже в состоянии полного простоя (0 запущенных контейнеров). Более того, падение демона создаёт риск разрыва соединений или затрудняет восстановление состояния процессов. Cardinal изначально спроектирован по daemonless-философии: статический бинарник (~5 МБ) вызывается только тогда, когда нужно запустить, остановить или проинспектировать контейнер.',
          en: 'In classical container systems like Docker or containerd, a persistent background daemon consumes 50-150 MB of resident RAM even when idle. Daemon crashes endanger state tracking and active workloads. Cardinal was engineered from first principles around a daemonless philosophy: a static ~5 MB binary runs only when executing, stopping, or inspecting containers.'
        }
      },
      {
        title: {
          ru: '2. Системные примитивы ядра Linux: clone(2) и cgroups v2',
          en: '2. Linux Primitives: clone(2) & cgroups v2'
        },
        content: {
          ru: 'Контейнер в Linux — это не виртуальная машина, а обычный процесс с ограниченным пространством имён. Cardinal использует системный вызов clone(2) с флагами CLONE_NEWPID, CLONE_NEWNS, CLONE_NEWNET, CLONE_NEWUTS и CLONE_NEWIPC. Ограничение потребления ресурсов (CPU shares, memory.max, io.weight) настраивается напрямую через контроллеры современной файловой системы cgroups v2 (`/sys/fs/cgroup/cardinal/<id>`).',
          en: 'Linux containers are standard processes isolated via kernel namespaces. Cardinal invokes clone(2) with CLONE_NEWPID, CLONE_NEWNS, CLONE_NEWNET, CLONE_NEWUTS, and CLONE_NEWIPC flags. Resource constraints (CPU quotas, memory.max, and I/O weights) are enforced directly through native cgroups v2 controllers (`/sys/fs/cgroup/cardinal/<id>`).'
        },
        code: {
          language: 'bash',
          caption: 'Пример ограничения ресурсов в Cardinal CLI',
          snippet: `# Запуск PostgreSQL с лимитом 1 ГБ RAM и 2 ядрами CPU
cardinal run -d --name pg-main \\
  --memory 1024m \\
  --cpus 2 \\
  -p 5432:5432 \\
  postgres:16

# Проверка реального потребления ресурсов через cgroups v2:
cardinal stats pg-main`
        }
      },
      {
        title: {
          ru: '3. Динамический проброс портов без перезапуска',
          en: '3. Dynamic Port Forwarding Without Restarts'
        },
        content: {
          ru: 'Одной из уникальных возможностей Cardinal является динамическое добавление и удаление портов на лету без необходимости пересоздавать контейнер. Команда `cardinal port add <container> <host_port>:<container_port>` напрямую вносит правила NAT в сетевой стек Linux, позволяя подключать новые сервисы в работающий контейнер мгновенно.',
          en: 'A distinct feature of Cardinal is dynamic port forwarding on running workloads without recreation. The command `cardinal port add <container> <host_port>:<container_port>` modifies Linux network NAT tables on the fly, immediately routing incoming packets.'
        }
      }
    ]
  },
  {
    id: 'nexa-launch-v0-1-4',
    slug: 'nexa-launch-v0-1-4',
    title: {
      ru: 'Вышел Nexa v0.1.4: независимая система управления пакетами для Linux на Rust',
      en: 'Nexa v0.1.4 Released: An Independent Rust-Based Package Manager for Linux'
    },
    summary: {
      ru: 'Nexa — самостоятельная система управления пакетами, репозиториями, версиями, сборками, зависимостями и программными окружениями для Linux: Nix-бэкенд поверх хранилища Nix, NAR-архивов и бинарных кэшей, нативные бэкенды apt/dnf/pacman/zypper/apk/xbps/portage, Flatpak/Snap/AppImage, детерминированный резолвер, транзакционные профили с откатом, подписанные репозитории по TUF, ed25519-подписи и CycloneDX SBOM в каждом релизе. Первый публичный релиз v0.1.0 вышел 15 сентября 2026, v0.1.4 — 10 декабря 2026.',
      en: 'Nexa is an independent package management system for Linux: a Nix backend reusing the Nix store, NAR archives, and binary caches, native backends for apt, dnf, pacman, zypper, apk, xbps, and portage, plus Flatpak, Snap, and AppImage; a deterministic resolver, transactional profiles with rollback, TUF-signed repositories, ed25519 signatures, and a CycloneDX SBOM in every release. v0.1.0 shipped September 15, 2026; v0.1.4 is the latest release as of December 10, 2026.'
    },
    category: {
      ru: 'Новости релизов',
      en: 'Release News'
    },
    badge: {
      ru: 'НОВОЕ · v0.1.4',
      en: 'NEW · v0.1.4'
    },
    date: '2026-12-10',
    readTime: {
      ru: '7 мин чтения',
      en: '7 min read'
    },
    tags: ['Nexa', 'Rust', 'Linux', 'Package Manager', 'Nix', 'TUF', 'SBOM', 'Cross-distribution', 'Release'],
    relatedProjectSlug: 'nexa',
    relatedProjectLabel: {
      ru: 'Смотреть Nexa на GitHub',
      en: 'Explore Nexa on GitHub'
    },
    externalUrl: 'https://github.com/animesao/nexa/releases/tag/v0.1.4',
    externalLabel: {
      ru: 'Релиз v0.1.4 на GitHub',
      en: 'View v0.1.4 on GitHub'
    },
    takeaways: {
      ru: [
        'Nexa — независимая система управления пакетами для Linux на Rust: не заменяет пакетный менеджер дистрибутива и не требует Nix, ядро системы дистрибутивно-независимо, каждый бэкенд — адаптер с одним контрактом.',
        'Архитектура: package.toml → подписанный репозиторий (HTTPS) → резолвер → план → транзакция (сначала сборка, потом переключение профиля) → поколение с откатом; Nix скрыт за одним трейтом-адаптером.',
        'Каждый релиз включает архив с бинарным файлом, SHA-256-файл, манифест проверки (SHA-256, размер, verdict file, --version для каждого артефакта) и CycloneDX SBOM; артефакты на GitHub Releases и GitHub Packages, плюс Docker-образ на ghcr.io/animesao/nexa.',
        'В релизе v0.1.4 самое свежее из уже реализованного — добавление репозитория через nexa repo add --root-key, синхронизация через nexa sync для автономных запросов, и работу с Flatpak/Snap/AppImage с проверкой digest при скачивании.',
        'Nexa pre-1.0: nexa-build, pkgs.nexa в Nix и Nexa Center (GUI) ещё не реализованы; подпись релизных артефактов выполняется вручную по внешнему протоколу, см. docs/security/key-management.md.'
      ],
      en: [
        'Nexa is an independent Rust-based package manager for Linux: it does not replace your distro\'s package manager and does not require Nix; the core is distribution-independent with each backend as a single-trait adapter.',
        'Architecture: package.toml manifest → signed repository (HTTPS) → resolver → plan → transaction (build first, then profile switch) → profile generation with rollback; the Nix backend stays behind a single adapter trait.',
        'Every release ships a tarball, a SHA-256 digest file, a verification manifest (SHA-256, size, file verdict, the artifact\'s own --version), and a CycloneDX SBOM; artifacts live on GitHub Releases and GitHub Packages, with a Docker image on ghcr.io/animesao/nexa.',
        'In v0.1.4 the newest shipped capabilities are nexa repo add with --root-key for pinning signed channel roots, nexa sync for verified offline copies that power offline --json queries, and Flatpak/Snap/AppImage handling with digest-verified downloads.',
        'Nexa is pre-1.0: nexa-build, the pkgs.nexa Nix derivation, and Nexa Center (Qt/QML GUI) are not implemented; release artifacts are unsigned and a human signs the manifest out of band per docs/security/key-management.md.'
      ]
    },
    sections: [
      {
        title: {
          ru: '1. Что такое Nexa и зачем он появился',
          en: '1. What Nexa Is and Why It Exists'
        },
        content: {
          ru: 'Nexa — самостоятельная система управления пакетами, репозиториями, версиями, сборками, зависимостями и программными окружениями для Linux. Она решает одну фундаментальную задачу: дать пользователю детерминированный, проверяемый и составной способ устанавливать программное обеспечение из нескольких источников, не заменяя при этом пакетный менеджер, который уже стоит в системе, и не требуя Nix, если его нет.',
          en: 'Nexa is an independent package management system for Linux addressing one fundamental problem: giving users a deterministic, verifiable, composable way to install software from multiple sources without replacing the package manager the system already has, and without requiring Nix if it is not present.'
        },
        callout: {
          ru: 'Дизайн-правило №1: слоистая, а не монолитная архитектура. Каждый крейт несёт одну ответственность и имеет свой README, описывающий её. Бэкенд меняется; CLI — тонкая оболочка над вызовами библиотек.',
          en: 'Design rule 1: layered, not monolithic. Each crate has one responsibility and a README that states it. The backend is swappable; the CLI is a thin shell over library calls.'
        }
      },
      {
        title: {
          ru: '2. Два семейства бэкендов: Nix и нативные дистрибутивы',
          en: '2. Two Backend Families: Nix and Native Distributions'
        },
        content: {
          ru: 'Nexa имеет два семейства бэкендов. Nix-бэкенд повторно использует хранилище Nix, NAR-архивы и бинарные кэши вместо изобретения контент-адресованного хранения, добавляя поверх них собственный слой: декларативный манифест package.toml, подписанные каналы репозиториев, резолвер, транзакционные изменения профиля с откатом и CLI, который Treats профиль пользователя как полноценный объект первого класса. Это не обёртка над nix-env: у Nexa свой формат пакетов, свои репозитории, свои правила разрешения и своя модель безопасности, а Nix остаётся деталью реализации, скрытой за одним трейтом.',
          en: 'Nexa has two backend families. The Nix backend reuses the Nix store, NAR archives, and binary caches instead of reinventing content-addressed storage, and adds its own layer above them: a declarative package.toml manifest, signed repository channels, a resolver, transactional profile changes with rollback, and a CLI that treats the user profile as a first-class object. It is not a wrapper around nix-env — Nexa has its own package format, its own repositories, its own resolution rules, and its own safety model; Nix stays behind one trait.'
        },
        code: {
          language: 'txt',
          caption: 'Пайплайн разрешения и установки в Nexa',
          snippet: `package.toml  ──►  repository index  ──►  resolver  ──►  plan  ──►  transaction  ──►  profile
   (data)          (signed, HTTPS)      (versions,   (review-  (build first,     (generation,
                                          conflicts)   able)      apply once)       rollback)`
        },
        callout: {
          ru: 'Нативные бэкенды (apt, dnf, pacman, zypper, apk, xbps, portage) управляют системными менеджерами пакетов напрямую. nexa install/upgrade/remove выполняют изменение через менеджер, которому принадлежит пакет, а не всегда через транзакционный движок Nix.',
          en: 'Native backends (apt, dnf, pacman, zypper, apk, xbps, portage) drive the system package managers directly. nexa install/upgrade/remove perform a change through the manager that owns the package rather than always through the Nix transaction engine.'
        }
      },
      {
        title: {
          ru: '3. Что изменилось в v0.1.4: источники, синхронизация и приложения',
          en: '3. What Is in v0.1.4: Sources, Sync & Applications'
        },
        content: {
          ru: 'Релиз v0.1.4 продолжает ряд изменений, начатый в v0.1.2, и закрепляет уже готовое в стабильную ветку. В числе существенных добавлений: источники пакетов как отдельный контракт (крейт nexa-source с собственным словарем возможностей, отдельным от Capability) — четыре источника: Nixpkgs через nix CLI, AUR через RPC с проверкой PKGBUILD, релизы GitHub с выбором архива по архитектуре, libc, версии glibc и доступному менеджеру, и любые каталоги Nexa, доверие которых выводится из подписных ключей. Синхронизация через nexa sync с проверкой подписанных репозиториев и установкой доверия при первом использовании, что позволяет запрашивать --json-ответы автономно от сети. Приложения: Flatpak (только из пользовательских удалённых репозиториев), Snap (сообщает о недоступности при не запущенном snapd) и AppImage (проверка digest, хранение в собственном каталоге пользователя).',
          en: 'Release v0.1.4 continues the work begun in v0.1.2 and stabilizes what is already implemented. Notable additions: package sources as a separate contract (the nexa-source crate with a capability vocabulary distinct from Capability) — four sources: Nixpkgs through the nix CLI, the AUR through its RPC with PKGBUILD review, GitHub Releases with asset selection by architecture, libc, glibc version, and available manager, and any Nexa catalogue whose trust derives from its signing keys. Verified repository synchronisation via nexa sync, establishing first-use trust explicitly and powering offline --json queries. Applications: Flatpak (only from user-configured remotes, never remote-add), Snap (reported unavailable when snapd is not running, which is normal), and AppImage (digest-verified downloads stored in the user\'s own directory).'
        },
        code: {
          language: 'bash',
          caption: 'Работа с репозиториями и синхронизация в Nexa',
          snippet: `# Добавить репозиторий с явным корнем доверия
nexa repo add mine https://packages.example.org/ --root-key <fingerprint>

# Проверить и загрузить в локальную копию
nexa sync mine

# Поиск и информация теперь работают автономно от сети
nexa search browser --json
nexa info firefox

# Установка — сначала сборка, потом одно переключение профиля
nexa install firefox

# Удаление через менеджер, которому принадлежит пакет
nexa remove firefox

# История всех операций, включая завершившиеся неудачей
nexa history

# Проверка: пути хранилища ещё совпадают? Профиль не дрейфует?
nexa verify

# Диагностика: способна ли машина устанавливать что-либо?
nexa doctor`
        }
      },
      {
        title: {
          ru: '4. Архитектура безопасности: TUF, ed25519 и проверка артефактов',
          en: '4. Security Architecture: TUF, ed25519 & Artifact Verification'
        },
        content: {
          ru: 'Безопасность в Nexa явная и документированная. HTTPS не считается гарантией подлинности: метаданные репозитория подписаны по модели TUF (root, timestamp, snapshot, targets), артефакты привязаны к контрольным суммам внутри подписанных метаданных, а первый раз доверие устанавливается явно через --root-key при добавлении репозитория. Скачиваемые файлы проверяются: скачивающий источник возвращает digest того, что действительно пришло, рядом с опубликованным, и несовпадение отвергается, а не только предупреждается. В репозитории docs/security/ содержится модель угроз (threat-model.md) и протокол управления ключами (key-management.md). Крейт nexa-security предоставляет ed25519-подписи, роли TUF, канонический JSON, безопасный для store-path осмотр архивов и политику доверия, которая по умолчанию отвергает unfree и restricted лицензии.',
          en: 'Security in Nexa is explicit and documented. HTTPS is not treated as authenticity: repository metadata is TUF-signed (root, timestamp, snapshot, targets), artifacts are digest-pinned inside signed metadata, and first-use trust is established explicitly via --root-key when adding a repository. Downloads are verified: a source\'s download returns the digest of what actually arrived beside the digest it published, and a mismatch is refused rather than merely warned about. The docs/security/ directory holds the threat model and the key-management protocol. The nexa-security crate provides ed25519 signatures, TUF roles, canonical JSON, store-path-safe archive inspection, and a trust policy that refuses unfree and restricted licences by default.'
        },
        callout: {
          ru: 'Ограничение текущей версии: релизные артефакты не подписаны. Человек подписывает манифест out of band, следуя docs/security/key-management.md, до того как релиз объявляется. CI ничего не подписывает и ничего не публикует из-за этого — это сделано осознанно.',
          en: 'Current version limitation: release artifacts are unsigned. A human signs the manifest out of band, following docs/security/key-management.md, before the release is announced. CI signs nothing and publishes nothing from CI — this is by design.'
        }
      },
      {
        title: {
          ru: '5. Качество, CI и кросс-платформенная проверка',
          en: '5. Quality, CI & Cross-Platform Validation'
        },
        content: {
          ru: 'Пространство работы — Rust 2024 с закреплённым инструментарием 1.91.0 в rust-toolchain.toml; для сборки достаточно Rust 1.85+. В CI на каждом пуше и теге запускаются четыре команды — fmt, check, test и clippy с -D warnings — и это единственные контрольные точки качества. Пространство запрещает unsafe_code, unwrap вне тестов и подавление предупреждений. Статический бинарник проверяется внутри контейнеров Debian 12, Ubuntu 24.04, Fedora 40, Arch Linux, Alpine 3.20, openSUSE Tumbleweed, Void и Gentoo stage3 с утверждениями обнаружения, обнаружения менеджеров, версии и возможностей; отдельный apt-job парсит реальный вывод apt-cache и dpkg-query. aarch64 выполняется нативно на ubuntu-24.04-arm и внутри двух ARM-контейнеров.',
          en: 'The workspace is Rust 2024 with a pinned toolchain of 1.91.0 in rust-toolchain.toml; Rust 1.85 or newer is enough to build. CI runs exactly four commands on every push and tag — fmt, check, test, and clippy with -D warnings — and those are the only quality gate. The workspace denies unsafe_code, forbids unwrap outside tests, and suppresses no warnings. The static binary is tested inside Debian 12, Ubuntu 24.04, Fedora 40, Arch Linux, Alpine 3.20, openSUSE Tumbleweed, Void, and Gentoo stage3 containers, asserting detection, manager discovery, version, and capabilities; a separate apt job parses real apt-cache and dpkg-query output. aarch64 is executed natively on ubuntu-24.04-arm and inside two ARM containers.'
        },
        code: {
          language: 'bash',
          caption: 'Локальные контрольные точки качества (то же, что в CI)',
          snippet: `# Требования: Rust >= 1.85 (закреплён 1.91.0 в rust-toolchain.toml)
cargo fmt --all -- --check
cargo check --workspace --all-targets
cargo test  --workspace --all-targets
cargo clippy --workspace --all-targets

# Репозиторий запрещает unsafe_code и unwrap вне тестов.
# Clippy с -D warnings — это единственный gate.`
        }
      },
      {
        title: {
          ru: '6. Текущий статус, известные ограничения и куда движется проект',
          en: '6. Current Status, Known Limitations & Direction'
        },
        content: {
          ru: 'Nexa — pre-1.0 и считается незавершённым. В релизе v0.1.4 реализовано и протестировано: манифест package.toml с валидацией и JSON-схемой, безопасность (ed25519, TUF, архивы, политика), репозиторий (подписанные индексы, кэш, локальный реестр), бэкенд-контракты (PackageBackend и SystemBackend с словарём Capability), Nix-адаптер, платформа (os-release, архитектура, libc, init, привилегии, обнаружение менеджеров), нативные бэкенды для семи менеджеров, приложения (Flatpak, Snap, AppImage), схема манифеста 2 с [[variants]], резолвер, профили, транзакции, подписи и цепочки, издательская конвейерная часть, синхронизация, команды CLI (platform, backend list/info/doctor/forget, source list/info/search, resolve, install, upgrade, remove, update, history, rollback, verify, doctor, clean, system status/plan/generations/rebuild/rollback). Не реализовано планируемого: nexa-build и инструменты сборщика (init/test/inspect), pkgs.nexa Nix-производная, Nexa Center (Qt/QML GUI) — последний не стартовал по дизайну, требуется стабильный API.',
          en: 'Nexa is pre-1.0 and incomplete. Implemented and tested in v0.1.4: the package.toml model with validation and JSON Schema, security (ed25519, TUF, archives, trust policy), repository (signed indexes, cache, local registry), backend contracts (PackageBackend and SystemBackend with the Capability vocabulary), the Nix adapter, platform (os-release, architecture, libc, init, privilege, manager discovery), native backends for seven managers, applications (Flatpak, Snap, AppImage), manifest schema 2 with [[variants]], resolver, profiles, transactions, signing and chains, the publication pipeline, synchronisation, and CLI commands (platform, backend list/info/doctor/forget, source list/info/search, resolve, install, upgrade, remove, update, history, rollback, verify, doctor, clean, system status/plan/generations/rebuild/rollback). Not implemented of the roadmap: nexa-build and builder tooling (init/test/inspect), the pkgs.nexa Nix derivation, and Nexa Center (Qt/QML GUI) — the GUI has not started, by design, because it needs a stable API first.'
        },
        callout: {
          ru: 'Принцип разработки: ничего не публикуется в репозитории, и нет команды, заявленной в дорожной карте, которая существует в виде заглушки. Команда появляется, когда она работает. См. ROADMAP.md для плана фаз и DECISIONS.md для уже принятых решений.',
          en: 'Development rule: nothing in this repository is published, and no command advertised in the roadmap exists in stub form. A command appears when it works. See ROADMAP.md for the phase plan and DECISIONS.md for the choices already made.'
        }
      }
    ]
  },
  {
    id: 'cardinal-nexa-integration-work',
    slug: 'cardinal-nexa-integration-work',
    title: {
      ru: 'Cardinal и Nexa: подготовка упаковки Cardinal как кандидата Nexa и что изменилось после v2.5.0',
      en: 'Cardinal Meets Nexa: Preparing the Runtime as a Nexa Package Candidate and What Changed After v2.5.0'
    },
    summary: {
      ru: 'Cardinal v2.5.0 вышел 7 декабря 2026 — серьёзный релиз каналов установки stable/dev, закрытия аудита безопасности v2.4.14 и переписанной документации. После него репозиторий github.com/animesao/cardinal пошёл на подготовку к упаковке Cardinal как кандидата Nexa: привязка сборочного флейка Nexa к зафиксированной ревизии Cardinal, проверка флейка на нативных amd64 и arm64 раннерах, ручная CI-сборка пакета и проверка установочного скрипта на пяти дистрибутивах. В заметке — что именно сделано, какие инфраструктурные контракты Nexa задействованы, и где проект сейчас находится (v2.5.1 ещё не релиз).',
      en: 'Cardinal v2.5.0 shipped December 7, 2026 — a significant release covering stable/dev installer channels, remediation of the v2.4.14 security audit, and rewritten documentation. Since then, the github.com/animesao/cardinal repository has been preparing to package Cardinal as a Nexa candidate: pinning the Nexa build flake to a locked Cardinal revision, verifying the flake on native amd64 and arm64 runners, exercising the publish build in manual CI, and testing the installer script across five distributions. This note covers what was done, which Nexa contracts are involved, and where the project stands (v2.5.1 is not yet a release).'
    },
    category: {
      ru: 'Интеграции и инфраструктура',
      en: 'Integrations & Infrastructure'
    },
    date: '2026-12-10',
    readTime: {
      ru: '6 мин чтения',
      en: '6 min read'
    },
    tags: ['Cardinal', 'Nexa', 'Package Management', 'Nix', 'CI/CD', 'SBOM', 'Cross-distribution', 'v2.5.0'],
    relatedProjectSlug: 'cardinal',
    relatedProjectLabel: {
      ru: 'Смотреть Cardinal Runtime',
      en: 'Explore Cardinal Runtime'
    },
    externalUrl: 'https://github.com/animesao/cardinal/compare/v2.5.0...main',
    externalLabel: {
      ru: 'Сравнение v2.5.0…main на GitHub',
      en: 'View v2.5.0…main diff on GitHub'
    },
    takeaways: {
      ru: [
        'Cardinal v2.5.0 (2026-12-07) не содержит изменений Go-кода относительно v2.4.15 — это релиз, приводящий в порядок документацию, форматы релиза и snap-пакет cardinal-cli. Все изменения после v2.5.0 посвящены подготовке к упаковке Cardinal как кандидата Nexa.',
        'Ключевой инженерный блок — привязка Nix-флейка Nexa к зафиксированной ревизии Cardinal: это гарантирует воспроизводимость сборки бинарника nexa и точное совпадение SBOM с инструкциями Cargo.lock, используемыми в самом Nexa.',
        'Флейк проверяется на нативных amd64 и arm64 раннерах, а ручная CI-сборка (manual dispatch) проходит через nexa publish build, чтобы убедиться, что пакет Cardinal корректно зарегистрирован в каталоге Nexa.',
        'Скрипт установки scripts/install.sh, который уже поддерживал armv7l и ppc64le с предупреждением при отсутствии заранее собранных бинарников, проверен на Debian, Ubuntu, Fedora, Alpine и openSUSE в контейнерах.',
        'В релизе v2.5.1 пока нет — коммиты после v2.5.0 (с 10 декабря) готовят метаданные релиза и обновляют пакет Nexa для кандидата Cardinal 2.5.1, но тег пока не создан.'
      ],
      en: [
        'Cardinal v2.5.0 (2026-12-07) contains no Go code changes beyond v2.4.15 — it is a release focused on bringing documentation, release formats, and the snap package cardinal-cli into order. All changes after v2.5.0 are about preparing to package Cardinal as a Nexa candidate.',
        'The key engineering milestone is pinning the Nexa build flake to a locked Cardinal revision, which guarantees reproducibility of the nexa binary build and exact SBOM alignment with the Cargo.lock instructions Nexa itself consumes.',
        'The flake is verified on native amd64 and arm64 runners, and the manual CI publish build exercises nexa publish build end to end, confirming that the Cardinal package is correctly registered in the Nexa catalogue.',
        'The installer script scripts/install.sh, which already supports armv7l and ppc64le with a warning when pre-built binaries are missing, has been tested on Debian, Ubuntu, Fedora, Alpine, and openSUSE containers.',
        'There is no v2.5.1 release yet — commits after v2.5.0 (from December 10 onward) prepare release metadata and update the Nexa package for the Cardinal 2.5.1 candidate, but no tag has been created.'
      ]
    },
    sections: [
      {
        title: {
          ru: '1. Cardinal v2.5.0: краткий контур по уже освещённому',
          en: '1. Cardinal v2.5.0: A Quick Recap of What Is Already Covered'
        },
        content: {
          ru: 'Релиз v2.5.0 (7 декабря 2026) уже разобран в заметке cardinal-v2-5-0-release. Кратко повторим контур, чтобы не начинать с нуля: это релиз без изменений Go-кода относительно v2.4.15; он переписывает README против реального кода cmd/ и internal/, исправляет примеры флагов запуска (-n и -e вместо неподдерживаемых --name/--env), добавляет полный справочник команд и флагов, уточняет статус seccomp/apparmor (встроенный профиль применяется, кастомные явно отклоняются), переименовывает snap-пакет в cardinal-cli и убирает ошибочные упоминания о публикации .snap в GitHub Releases. Каналы установки stable/dev появились в v2.4.15 вместе с фиксацией коммита и branch-aware версиями бинарников через scripts/version.sh.',
          en: 'Release v2.5.0 (December 7, 2026) is already covered in the cardinal-v2-5-0-release note. To avoid restarting from zero: it contains no Go code changes beyond v2.4.15; it rewrites README.md against the actual cmd/ and internal/ code, fixes run flag examples (-n and -e instead of unsupported --name/--env), adds complete command and flag references, clarifies the seccomp/apparmor status (the built-in profile applies, custom profiles are explicitly refused), renames the snap package to cardinal-cli, and removes incorrect mentions of .snap publication on GitHub Releases. The stable/dev installer channels and branch-aware binary versioning via scripts/version.sh landed in v2.4.15.'
        },
        callout: {
          ru: 'Важный контекст: ничего нового в рантайме Cardinal после v2.5.0 не появилось. Все коммиты после 7 декабря направлены на подготовку к упаковке Cardinal как кандидата Nexa — это заметка о том, что именно сделано в этот период.',
          en: 'Important context: nothing new in the Cardinal runtime itself has appeared after v2.5.0. Every commit after December 7 is about preparing to package Cardinal as a Nexa candidate — this note is about what exactly was done in that period.'
        }
      },
      {
        title: {
          ru: '2. Почему Cardinal упаковывается в Nexa',
          en: '2. Why Cardinal Is Being Packaged into Nexa'
        },
        content: {
          ru: 'Cardinal — статический бинарный файл ~5 МБ на Go, распространяемый в собственных форматах (.deb, .rpm, .pkg.tar.zst, .apk, .tar.gz, AppImage). В экосистеме Nexa он становится одним из пакетов, который можно устанавливать через не зависящий от дистрибутива механизм: nexa install cardinal установит сторонний пакет точно так же, как firefox или любой другой, с таким же резолвером, историей, проверкой и откатом. Для этого требуется, чтобы Cardinal был представлен в каталоге Nexa в виде манифеста package.toml с правильной схемой, версией, зависимостями и источниками, а также чтобы процесс его публикации был проверяемым и воспроизводимым.',
          en: 'Cardinal is a static ~5 MB Go binary distributed in its own formats (.deb, .rpm, .pkg.tar.zst, .apk, .tar.gz, AppImage). In the Nexa ecosystem, it becomes one of the packages installable through a distribution-independent mechanism: nexa install cardinal would install the third-party package exactly like firefox or any other, with the same resolver, history, verification, and rollback. For that to work, Cardinal must be represented in the Nexa catalogue as a package.toml manifest with the correct schema, version, dependencies, and sources, and the process of publishing it must be verifiable and reproducible.'
        }
      },
      {
        title: {
          ru: '3. Инфраструктура упаковки: флейк, CI и скрипт установки',
          en: '3. Packaging Infrastructure: Flake, CI & Installer'
        },
        content: {
          ru: 'Подготовка начинается с привязки сборочного флейка Nexa к зафиксированной ревизии Cardinal. Точка фиксации выбрана так, чтобы SBOM релиза Nexa, собранный из Cargo.lock, точно соответствовал инструкциям, используемым в собственном build-пайплайне Nexa — это создаёт единый контракт прозрачности: один и тот же SBOM описывает и то, что внутри самого Nexa, и то, как Cardinal в него попадает. Флейк проверяется на двух нативных раннерах — amd64 и arm64 — чтобы убедиться, что воспроизводимость сохраняется на обеих архитектурах, на которых статические бинарники Cardinal выпускаются. Далее идёт ручная CI-сборка: workflow .github/workflows/installer-test.yml (тестирует install.sh на Debian, Ubuntu, Fedora, Alpine и openSUSE в контейнерах) и .github/workflows/release-verify.yml (проверяет контрольную сумму релизного архива и запускает nexa --version после пуша тега). Эти workflow-ы не новые в Cardinal — они появились в процессе подготовки к упаковке и существуют, чтобы гарантировать, что добавление Cardinal в каталог Nexa не нарушит существующие гарантии качества. Наконец, scripts/install.sh — установочный скрипт, который уже поддерживал armv7l (ARMv7) и ppc64le (POWER) с предупреждением при отсутствии заранее собранных бинарников. В контексте упаковки Cardinal в Nexa он должен уметь устанавливать cardinal через механизм Nexa, когда система уже настроена на использование репозитория Nexa, и проверять контрольную сумму скачанного артефакта перед установкой.',
          en: 'The packaging work starts with pinning the Nexa build flake to a locked Cardinal revision. The pinned revision is chosen so that the Nexa release SBOM, generated from Cargo.lock, exactly matches the instructions used in Nexa\'s own build pipeline — this creates a single transparency contract: the same SBOM describes both what is inside Nexa itself and how Cardinal enters it. The flake is verified on two native runners — amd64 and arm64 — to confirm reproducibility holds on both architectures Cardinal static binaries are shipped for. Next comes the manual CI build: .github/workflows/installer-test.yml (tests install.sh on Debian, Ubuntu, Fedora, Alpine, and openSUSE containers) and .github/workflows/release-verify.yml (verifies the release tarball digest and runs nexa --version after tag push). These workflows are not new to Cardinal — they were added during the packaging preparation to guarantee that adding Cardinal to the Nexa catalogue does not break existing quality guarantees. Finally, scripts/install.sh — the installer script that already supports armv7l and ppc64le with a warning when pre-built binaries are not available. In the context of packaging Cardinal into Nexa, it must be able to install cardinal via the Nexa mechanism when the system is already configured to use the Nexa repository, and to verify the downloaded artifact\'s digest before installing.'
        }
      },
      {
        title: {
          ru: '4. Что именно содержится в коммитах после v2.5.0',
          en: '4. What the Post-v2.5.0 Commits Actually Contain'
        },
        content: {
          ru: 'Сравнение v2.5.0...main показывает 14 коммитов, все датой 10 декабря 2026. Это не очередной релиз — это подготовка. Коммиты охватывают: документирование проверенного покрытия сборки Nexa и границ публикации, валидацию флейка Nexa с закреплённым CLI нативных раннеров, выполнение сборки публикации в ручном CI, проверку флейка на amd64 и arm64, формирование Nix-lock-данных для воспроизводимой сборки, фиксацию входов флейка, закрепление сборочной ревизии флейка, уточнение provenance закреплённой ревизии, обновление пакета Nexa для кандидата Cardinal 2.5.1, подготовку метаданных релиза Cardinal 2.5.1 и улучшения инфраструктуры бота Nexa с тестированием install.sh на пяти дистрибутивах.',
          en: 'The v2.5.0...main comparison shows 14 commits, all dated December 10, 2026. This is not another release — it is preparation. The commits cover: documenting verified Nexa build coverage and the publication boundary, validating the Nexa flake with a pinned upstream CLI on native runners, exercising the publish build in manual CI, verifying the flake on amd64 and arm64, generating Nix lock data for reproducible Nexa builds, pinning the flake inputs, pinning the Nexa build to the locked Cardinal flake revision, clarifying the locked flake revision provenance, updating the Nexa package for the Cardinal 2.5.1 candidate, preparing Cardinal 2.5.1 release metadata, and adding Nexa-linux bot infrastructure and CI improvements that test install.sh on Debian, Ubuntu, Fedora, Alpine, and openSUSE containers.'
        },
        code: {
          language: 'txt',
          caption: '14 коммитов после v2.5.0 (все 10 декабря 2026) — подготовка, не релиз',
          snippet: `763f1eb — Merge PR #44: arena/b03ed167-cardinal\n3e3afa0 — Update Nexa package for Cardinal 2.5.1 candidate\n09189a4 — Prepare Cardinal 2.5.1 release metadata\n80f364e — Merge PR #43: arena/b03ed167-cardinal\n7722f39 — Document verified Nexa build coverage & publication boundary\n5c7b20d — Verify Nexa flake on native amd64 and arm64 runners\ne84e1b3 — Exercise Nexa publish build in manual CI\na284cc8 — Validate Nexa manifest with pinned upstream CLI on demand\n2257d15 — Clarify locked flake revision provenance\n54c6e9c — Pin Nexa build to locked Cardinal flake revision\n497f537 — Pin Nix flake inputs for Nexa package reproducibility\n8394f83 — Generate Nix lock data for reproducible Nexa build\n7e88f07 — Expose Nexa Nix build failures as CI annotations\n976a543 — Add pinned Nexa install package and Nix build check`
        }
      },
      {
        title: {
          ru: '5. Какие контракты Nexa задействованы в упаковке Cardinal',
          en: '5. Which Nexa Contracts Are Involved in Packaging Cardinal'
        },
        content: {
          ru: 'Упаковка Cardinal в Nexa затрагивает три контракта, определённых в репозитории Nexa. Первый — контракт манифеста (kрейт nexa-manifest): Cardinal должен быть описан в package.toml с корректной схемой 2, полем [[variants]] и контролем версии. Второй — контракт репозитория (kрейт nexa-repository): пакет Cardinal должен быть доступен через подписанный репозиторий с индексами каналов, кэшем метаданных и локальным реестром для автономной работы. Третий — контракт издательской конвейерной части (kрейт nexa-publish-core): версионирование, промоушен каналов и публикация через GitHub Releases, GitHub Packages и Docker. Контракт безопасности (kрейт nexa-security) задействован косвенно: хотя релизные артефакты не подписаны, манифест проверки (manifest.json) содержит SHA-256 каждого артефакта, и этот манифест подписывается человеком out of band.',
          en: 'Packaging Cardinal into Nexa touches three contracts defined in the Nexa repository. The first is the manifest contract (the nexa-manifest crate): Cardinal must be described in package.toml with the correct schema 2, a [[variants]] field, and version control. The second is the repository contract (the nexa-repository crate): the Cardinal package must be available through a signed repository with channel indexes, a metadata cache, and a local registry for offline use. The third is the publication pipeline contract (the nexa-publish-core crate): versioning, channel promotion, and publishing through GitHub Releases, GitHub Packages, and Docker. The security contract (the nexa-security crate) is involved indirectly: although release artifacts are not signed, the verification manifest (manifest.json) contains the SHA-256 of every artifact, and that manifest is signed out of band by a human.'
        }
      },
      {
        title: {
          ru: '6. Где проект сейчас: v2.5.1 ещё не релиз, версия в versions.json',
          en: '6. Where the Project Stands: v2.5.1 Is Not a Release, versions.json Remains v2.5.0'
        },
        content: {
          ru: 'На текущий момент Cardinal в репозитории github.com/animesao/cardinal находится в состоянии подготовки к релизу v2.5.1. Тег v2.5.1 ещё не создан — последний релизный тег это v2.5.0 (7 декабря 2026). Файл versions.json в репозитории сайта по-прежнему содержит v2.5.0 для cardinal — это корректно, так как versions.json отражает последний релиз, а не состояние main. Коммиты после v2.5.0 готовят meta-данные для будущего релиза, но товарный релизまだ не выпущен. Пользователи, которым нужна актуальная версия, могут использовать канал dev в install.sh для сборки из develop, или ждать релизного тега.',
          en: 'As of now, Cardinal in the github.com/animesao/cardinal repository is in preparation for the v2.5.1 release. The v2.5.1 tag has not been created yet — the last release tag is v2.5.0 (December 7, 2026). The versions.json file in the website repository still contains v2.5.0 for cardinal — this is correct, since versions.json reflects the last release, not the state of main. Commits after v2.5.0 prepare metadata for a future release, but no shipping release has been made yet. Users who need the latest version can use the dev channel in install.sh to build from develop, or wait for the release tag.'
        },
        callout: {
          ru: 'Ссылки на проект: github.com/animesao/cardinal (рантайм), github.com/animesao/nexa (упаковщик). Оба репозитория открыты, без веб-сайта кроме GitHub. Подписи релизов Cardinal — cosign (keyless), подписи релизов Nexa — ещё не автоматизированы.',
          en: 'Project links: github.com/animesao/cardinal (runtime), github.com/animesao/nexa (packager). Both repositories are open-source with no website other than GitHub. Cardinal release signatures use cosign (keyless); Nexa release signing is not yet automated.'
        }
      }
    ]
  }
]
