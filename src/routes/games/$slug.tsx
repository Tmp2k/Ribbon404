import { createFileRoute, notFound } from '@tanstack/react-router'
import { lazy, Suspense, type ComponentType } from 'react'
import { games } from '../../game-registry'

const modules = import.meta.glob<{ default: ComponentType }>('../../games/*/Game.tsx')
const components = new Map(Object.entries(modules).map(([path, load]) => [path.split('/').at(-2), lazy(load)]))

export const Route = createFileRoute('/games/$slug')({
  beforeLoad: ({ params }) => {
    if (!games.some(game => game.slug === params.slug) || !components.has(params.slug)) throw notFound()
  },
  component: GameRoute,
})

function GameRoute() {
  const Game = components.get(Route.useParams().slug)!
  return <Suspense fallback={<main style={{ position: 'fixed', inset: 0, background: '#16283a' }} aria-label="Loading game" />}><Game /></Suspense>
}
