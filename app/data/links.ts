export interface PublicLink {
  id: string
  label: {
    ru: string
    en: string
  }
  description?: {
    ru: string
    en: string
  }
  url: string
  icon: string
  category: 'social' | 'project' | 'official'
  badge?: string
}

export interface ContactsConfig {
  github?: string
  cardinalRepo?: string
  cardinalWingsRepo?: string
  cardinalPanelRepo?: string
  cardinalOrg?: string
  cardinalBlueprintsRepo?: string
  // Unverified/unknown contacts left intentionally undefined - never displayed
  email?: string
  discord?: string
  telegram?: string
  twitter?: string
}

export const publicContacts: ContactsConfig = {
  github: 'https://github.com/animesao',
  cardinalRepo: 'https://github.com/animesao/cardinal',
  cardinalWingsRepo: 'https://github.com/animesao/cardinal-wings',
  cardinalPanelRepo: 'https://github.com/animesao/cardinal-panel',
  cardinalOrg: 'https://github.com/cardinal-organization',
  cardinalBlueprintsRepo: 'https://github.com/cardinal-organization/cardinal-blueprints',
  discord: 'https://dsc.gg/cardinal-organization'
}

/**
 * Primary public profile & community channels (3 balanced cards)
 */
export function getPrimaryChannelLinks(): PublicLink[] {
  const links: PublicLink[] = []

  if (publicContacts.github) {
    links.push({
      id: 'github',
      label: {
        ru: 'GitHub профиль',
        en: 'GitHub Profile'
      },
      description: {
        ru: 'Все open-source репозитории, коммиты и релизы.',
        en: 'All open-source repositories, commits, and releases.'
      },
      url: publicContacts.github,
      icon: 'i-simple-icons-github',
      category: 'social',
      badge: '@animesao'
    })
  }

  if (publicContacts.cardinalOrg) {
    links.push({
      id: 'cardinal-org',
      label: {
        ru: 'Организация Cardinal',
        en: 'Cardinal Organization'
      },
      description: {
        ru: 'Официальная GitHub-организация и реестр Blueprints.',
        en: 'Official GitHub organization and Blueprints registry.'
      },
      url: publicContacts.cardinalOrg,
      icon: 'i-lucide-layers',
      category: 'official',
      badge: '@cardinal-organization'
    })
  }

  if (publicContacts.discord) {
    links.push({
      id: 'discord',
      label: {
        ru: 'Discord сообщество',
        en: 'Discord Community'
      },
      description: {
        ru: 'Обсуждение Cardinal, релизы, вопросы и связь.',
        en: 'Cardinal discussions, release updates, questions, and chat.'
      },
      url: publicContacts.discord,
      icon: 'i-simple-icons-discord',
      category: 'official',
      badge: 'dsc.gg/cardinal-organization'
    })
  }

  return links
}

/**
 * Direct repository links (4 balanced items)
 */
export function getProjectRepoLinks(): PublicLink[] {
  const links: PublicLink[] = []

  if (publicContacts.cardinalRepo) {
    links.push({
      id: 'cardinal-repo',
      label: { ru: 'Cardinal', en: 'Cardinal' },
      url: publicContacts.cardinalRepo,
      icon: 'i-lucide-box',
      category: 'project',
      badge: 'animesao/cardinal'
    })
  }

  if (publicContacts.cardinalWingsRepo) {
    links.push({
      id: 'cardinal-wings-repo',
      label: { ru: 'Cardinal Wings', en: 'Cardinal Wings' },
      url: publicContacts.cardinalWingsRepo,
      icon: 'i-lucide-cpu',
      category: 'project',
      badge: 'animesao/cardinal-wings'
    })
  }

  if (publicContacts.cardinalPanelRepo) {
    links.push({
      id: 'cardinal-panel-repo',
      label: { ru: 'Cardinal Panel', en: 'Cardinal Panel' },
      url: publicContacts.cardinalPanelRepo,
      icon: 'i-lucide-layout-dashboard',
      category: 'project',
      badge: 'animesao/cardinal-panel'
    })
  }

  if (publicContacts.cardinalBlueprintsRepo) {
    links.push({
      id: 'cardinal-blueprints-repo',
      label: { ru: 'Cardinal Blueprints', en: 'Cardinal Blueprints' },
      url: publicContacts.cardinalBlueprintsRepo,
      icon: 'i-lucide-file-json',
      category: 'project',
      badge: 'cardinal-blueprints'
    })
  }

  return links
}

/**
 * Returns all confirmed and non-empty public links
 */
export function getConfirmedPublicLinks(_locale: 'ru' | 'en' = 'ru'): PublicLink[] {
  return [...getPrimaryChannelLinks(), ...getProjectRepoLinks()]
}
