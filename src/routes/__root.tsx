import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { AudioProvider } from '../shared/audio/audio'

export const Route = createRootRoute({
  component: () => <AudioProvider><Outlet /></AudioProvider>,
  notFoundComponent: () => <main className="credits"><h1>Page not found</h1><Link to="/">Return to arcade</Link></main>,
})
