import { createFileRoute, Link } from '@tanstack/react-router'
import { games } from '../game-registry'
import { Controller, Speaker } from '../shared/Icons'
import { useAudio } from '../shared/audio/audio'
import cartridge from '../shared/assets/cartridge.png'
import '../arcade.css'

export const Route = createFileRoute('/')({ component: Arcade })

function Arcade() {
  const { muted, toggleMute } = useAudio()
  return <div className="arcade">
    <header className="topbar flex items-center justify-between">
      <span className="brand flex items-center gap-3"><Controller />Ribbon404</span>
      <button className="sound flex items-center gap-2" onClick={toggleMute} aria-label="Mute arcade sound" aria-pressed={muted}><Speaker muted={muted} /> Sound {muted ? 'off' : 'on'}</button>
    </header>
    <main>
      <section className="console" aria-labelledby="arcade-title">
        <div className="console-top flex items-center justify-between"><span className="flex items-center gap-2"><i className="led" /> POWER</span><span>R404 • POCKET SYSTEM</span></div>
        <div className="screen"><div className="hero-text"><h1 id="arcade-title">Pocket<br/>Arcade<span>.</span></h1><p>A home for family-friendly<br/>browser games.</p></div></div>
        <div className="console-bottom flex items-center justify-between" aria-hidden="true"><span className="model">RIBBON<span> // </span>404</span><div className="vents">{[1,2,3,4,5,6,7].map(i => <i key={i}/>)}</div></div>
      </section>
      <section className="library" aria-labelledby="library-title">
        <div className="library-head flex items-center justify-between"><div className="flex items-center gap-3"><span className="library-icon" aria-hidden="true">▦</span><h2 id="library-title">Game library</h2></div><span className="count">{String(games.length).padStart(2, '0')} {games.length === 1 ? 'GAME' : 'GAMES'}</span></div>
        {games.length === 0 ? <div className="empty"><img src={cartridge} alt="" /><h3>No games yet</h3><p>New games will appear here when added.</p></div> :
          <div className="cards">{games.map(game => <article key={game.slug}><Link to="/games/$slug" params={{ slug: game.slug }}><img className="banner" src={game.image} alt="" /><div className="card-body"><small>{game.category}</small><h3><img src={game.icon} alt="" />{game.title}</h3><p>{game.description}</p></div></Link><div className="byline">By {game.creator}</div></article>)}</div>}
      </section>
    </main>
    <footer className="flex items-center justify-between"><span>Ribbon404 Arcade</span><Link to="/attributions">Attributions ↗</Link></footer>
  </div>
}
