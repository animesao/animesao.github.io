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
  }
]
