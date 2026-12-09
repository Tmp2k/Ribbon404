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

import bunnyIcon from './games/bunny-hop/assets/icon.svg'
import bunnyBanner from './games/bunny-hop/assets/banner.svg'
import shopIcon from './games/serenas-shop/assets/icon.svg'
import shopBanner from './games/serenas-shop/assets/banner.svg'

export const games: readonly GameEntry[] = [
  {
    slug: 'serenas-shop',
    title: 'Serena’s Shop',
    description: 'Fill your pink trolley, try on ribbon-trimmed outfits and dress up at home.',
    category: 'Dress-up',
    icon: shopIcon,
    image: shopBanner,
    creator: 'Tmp2k',
  },
  {
    slug: 'bunny-hop',
    title: 'Bunny Hop',
    description: 'Hop over garden surprises and see how far you can go!',
    category: 'arcade',
    icon: bunnyIcon,
    image: bunnyBanner,
    creator: 'Tmp2k',
  },
]
