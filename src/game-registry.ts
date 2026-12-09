export interface GameEntry {
  /** Stable, unique lowercase kebab-case identifier. Opens at /games/<slug>. */
  slug: string
  title: string
  description: string
  category: string
  icon: string
  /** Local wide preview artwork. */
  image: string
  /** Manually entered GitHub username, displayed as plain text. */
  creator: string
}

export const games: readonly GameEntry[] = []
