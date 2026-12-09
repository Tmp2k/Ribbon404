import { createFileRoute, Link } from '@tanstack/react-router'
export const Route = createFileRoute('/attributions')({
  component: () => <main className="credits"><Link to="/">← Back to arcade</Link><h1>Attributions</h1><p>Original pixel artwork created for Ribbon404.</p><p>Press Start 2P by the Press Start 2P Project Authors and Space Mono by the Space Mono Project Authors are distributed under the SIL Open Font License.</p></main>,
})
