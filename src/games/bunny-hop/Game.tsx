import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { useAudio } from '../../shared/audio/audio'
import { Speaker } from '../../shared/Icons'
import './game.css'

type Obstacle = { x: number; kind: number }
type Puff = { x: number; y: number; life: number }
const STORE = 'ribbon404:game:bunny-hop:high-score'
const kinds = [
  { width: 25, height: 31, color: '#f59b62', accent: '#ffe59b' },
  { width: 39, height: 25, color: '#72bd65', accent: '#b5e57d' },
  { width: 23, height: 40, color: '#9879d1', accent: '#ddc7ff' },
]

export default function BunnyHop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mutedRef = useRef(false)
  const { muted, toggleMute } = useAudio()
  const [best, setBest] = useState(() => {
    try { return Number(localStorage.getItem(STORE)) || 0 } catch { return 0 }
  })
  const bestRef = useRef(best)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(paused)
  const [started, setStarted] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const gameRef = useRef({ started: false, over: false, score: 0, time: 0, spawn: 0, speed: 250, jump: 0, velocity: 0, obstacles: [] as Obstacle[], puffs: [] as Puff[] })
  useEffect(() => { mutedRef.current = muted }, [muted])
  useEffect(() => { pausedRef.current = paused }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const game = gameRef.current
    let frame = 0
    let previous = 0
    let width = 800
    let height = 390
    const playfieldBottom = () => height - (width < 600 ? 156 : 118)
    const ground = () => Math.round(height * .68)
    let audio: AudioContext | null = null

    const chirp = (frequency: number, duration: number, type: OscillatorType, volume: number, slide = 0) => {
      if (mutedRef.current) return
      try {
        audio ??= new AudioContext()
        if (audio.state === 'suspended') void audio.resume()
        const oscillator = audio.createOscillator()
        const gain = audio.createGain()
        oscillator.type = type
        oscillator.frequency.setValueAtTime(frequency, audio.currentTime)
        if (slide) oscillator.frequency.exponentialRampToValueAtTime(slide, audio.currentTime + duration)
        gain.gain.setValueAtTime(volume, audio.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration)
        oscillator.connect(gain).connect(audio.destination)
        oscillator.start()
        oscillator.stop(audio.currentTime + duration)
      } catch { /* The game remains playable if browser audio is unavailable. */ }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const jump = () => {
      if (pausedRef.current) return
      if (game.over) {
        game.started = true; game.over = false; game.score = 0; game.time = 0; game.speed = 250; game.spawn = 0; game.jump = 0; game.velocity = 0; game.obstacles = []; game.puffs = []
        chirp(560, .1, 'sine', .075, 760)
        setScore(0); setStarted(true); setGameOver(false)
        return
      }
      if (!game.started) { game.started = true; setStarted(true); setGameOver(false); chirp(480, .1, 'sine', .07, 680) }
      if (game.jump === 0) {
        game.velocity = 550
        game.puffs.push({ x: 105, y: ground(), life: .35 })
        chirp(420, .13, 'sine', .09, 790)
      }
    }

    const drawBunny = (x: number, feet: number, hopping: boolean) => {
      const bob = hopping ? Math.sin(game.time * 17) * 2 : Math.sin(game.time * 8) * 2
      const y = feet + bob
      ctx.save()
      ctx.translate(x, y - game.jump)
      ctx.fillStyle = '#ffffff'
      ctx.beginPath(); ctx.ellipse(0, -19, 20, 18, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.ellipse(-9, -43, 6, 20, -.2, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.ellipse(5, -45, 6, 22, .18, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#f4a6b4'
      ctx.beginPath(); ctx.ellipse(-8, -44, 2.8, 14, -.2, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.ellipse(6, -47, 2.8, 16, .18, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#d8b7ee'
      ctx.beginPath(); ctx.arc(-16, -27, 5, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#354451'
      ctx.beginPath(); ctx.arc(-5, -23, 2.1, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#ee8d9c'
      ctx.beginPath(); ctx.arc(5, -18, 2.4, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = '#63515c'; ctx.lineWidth = 1.5
      ctx.beginPath(); ctx.arc(3, -14, 4, .25, 1.45); ctx.stroke()
      ctx.fillStyle = '#f4a6b4'
      ctx.beginPath(); ctx.ellipse(-9, -3, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill()
      ctx.beginPath(); ctx.ellipse(10, -3, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)
      const sky = ctx.createLinearGradient(0, 0, 0, height)
      sky.addColorStop(0, '#9be8f2'); sky.addColorStop(.65, '#d8f6ed'); sky.addColorStop(1, '#fff0ca')
      ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height)
      ctx.fillStyle = '#ffe386'; ctx.beginPath(); ctx.arc(width - 70, 67, 34, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#f9fff0'
      for (const [x, y, scale] of [[width * .2, 70, 1], [width * .56, 48, .75], [width * .78, 105, .55]] as const) {
        ctx.beginPath(); ctx.arc(x, y, 17 * scale, 0, Math.PI * 2); ctx.arc(x + 20 * scale, y - 7 * scale, 23 * scale, 0, Math.PI * 2); ctx.arc(x + 44 * scale, y, 16 * scale, 0, Math.PI * 2); ctx.fill()
      }
      ctx.fillStyle = '#9cdb9a'; ctx.beginPath(); ctx.ellipse(width * .23, ground() + 14, width * .5, 104, 0, Math.PI, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#6dc98b'; ctx.beginPath(); ctx.ellipse(width * .82, ground() + 13, width * .48, 89, 0, Math.PI, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#79ce82'; ctx.fillRect(0, ground(), width, height - ground())
      ctx.fillStyle = '#54a967'; ctx.fillRect(0, ground(), width, 7)
      for (let x = 14; x < width; x += 33) {
        const dot = ((x * 37) % 17)
        ctx.fillStyle = x % 2 ? '#bde989' : '#fae49a'
        ctx.fillRect(x, ground() + 19 + dot, 4, 4)
        ctx.fillStyle = '#358d68'; ctx.fillRect(x + 11, ground() + 30 + dot / 2, 3, 8)
      }
      for (const puff of game.puffs) {
        ctx.globalAlpha = Math.max(0, puff.life / .35) * .55
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(puff.x, puff.y - puff.life * 18, 5 + (0.35 - puff.life) * 12, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1
      for (const obstacle of game.obstacles) {
        const item = kinds[obstacle.kind]; const y = ground()
        if (obstacle.kind === 0) {
          ctx.fillStyle = item.color; ctx.fillRect(obstacle.x + 5, y - 17, 15, 17); ctx.fillRect(obstacle.x, y - 23, 25, 11)
          ctx.fillStyle = item.accent; ctx.fillRect(obstacle.x + 7, y - 21, 3, 3); ctx.fillRect(obstacle.x + 16, y - 20, 3, 3)
        } else if (obstacle.kind === 1) {
          ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(obstacle.x + 12, y - 12, 12, Math.PI, 0); ctx.arc(obstacle.x + 27, y - 12, 12, Math.PI, 0); ctx.fillRect(obstacle.x, y - 13, 39, 13); ctx.fill()
          ctx.fillStyle = item.accent; ctx.fillRect(obstacle.x + 9, y - 12, 4, 4); ctx.fillRect(obstacle.x + 28, y - 16, 4, 4)
        } else {
          ctx.fillStyle = '#5ea45f'; ctx.fillRect(obstacle.x + 10, y - 21, 4, 21)
          ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(obstacle.x + 12, y - 25, 11, 0, Math.PI * 2); ctx.fill()
          ctx.fillStyle = item.accent; ctx.beginPath(); ctx.arc(obstacle.x + 12, y - 25, 4, 0, Math.PI * 2); ctx.fill()
        }
      }
      ctx.fillStyle = '#35665a'
      ctx.fillRect(0, playfieldBottom(), width, height - playfieldBottom())
      ctx.fillStyle = '#284f4a'
      ctx.fillRect(0, playfieldBottom(), width, 4)
      ctx.fillStyle = '#9bcbb0'
      for (let x = 18; x < width; x += 32) ctx.fillRect(x, playfieldBottom() + 12 + (x % 19), 4, 3)
      drawBunny(105, ground(), game.started && !game.over)
      ctx.fillStyle = '#fffdf5'; ctx.font = 'bold 20px "Space Mono", monospace'; ctx.textAlign = 'right'
      ctx.fillText(`SCORE  ${Math.floor(game.score).toString().padStart(5, '0')}`, width - 22, 36)
      ctx.fillStyle = '#4e7363'; ctx.font = 'bold 12px "Space Mono", monospace'; ctx.fillText(`BEST  ${bestRef.current.toString().padStart(5, '0')}`, width - 23, 58)
      if (!game.started || game.over || pausedRef.current) {
        ctx.fillStyle = '#283d4c'; ctx.textAlign = 'center'
        ctx.font = 'bold 30px "Press Start 2P", monospace'
        ctx.fillText(pausedRef.current ? 'TAKE A BREATHER' : game.over ? 'NICE HOP!' : 'BUNNY HOP!', width / 2, height * .45)
        ctx.font = 'bold 14px "Space Mono", monospace'
        ctx.fillText(pausedRef.current ? 'Tap Resume when you are ready' : game.over ? 'Tap or press Space to hop again' : 'Tap anywhere or press Space to start hopping', width / 2, height * .45 + 34)
      }
    }

    const finish = () => {
      game.over = true; game.started = false
      setStarted(false); setGameOver(true)
      const score = Math.floor(game.score)
      if (score > bestRef.current) {
        bestRef.current = score; setBest(score)
        try { localStorage.setItem(STORE, String(score)) } catch { /* The session high score still works. */ }
      }
      chirp(340, .14, 'triangle', .07, 250); window.setTimeout(() => chirp(250, .17, 'sine', .06, 190), 110)
    }

    const tick = (now: number) => {
      const dt = Math.min((now - previous) / 1000 || 0, .04); previous = now
      if (!pausedRef.current && game.started && !game.over) {
        game.time += dt; game.score += dt * 10; game.speed = Math.min(250 + game.time * 9, 570)
        setScore(Math.floor(game.score))
        game.spawn -= dt
        if (game.spawn <= 0) {
          game.obstacles.push({ x: width + 15, kind: Math.floor(Math.random() * kinds.length) })
          game.spawn = Math.max(.76, 1.45 + Math.random() * .65 - game.time * .012)
        }
        game.jump = Math.max(0, game.jump + game.velocity * dt)
        game.velocity -= 1450 * dt
        if (game.jump === 0) game.velocity = 0
        for (const obstacle of game.obstacles) obstacle.x -= game.speed * dt
        game.obstacles = game.obstacles.filter(item => item.x > -55)
        game.puffs = game.puffs.map(puff => ({ ...puff, life: puff.life - dt })).filter(puff => puff.life > 0)
        const rabbitBox = { left: 86, right: 123, top: ground() - game.jump - 43, bottom: ground() - game.jump - 2 }
        for (const obstacle of game.obstacles) {
          const item = kinds[obstacle.kind]
          const box = { left: obstacle.x + 3, right: obstacle.x + item.width - 3, top: ground() - item.height + 5, bottom: ground() }
          if (rabbitBox.left < box.right && rabbitBox.right > box.left && rabbitBox.top < box.bottom && rabbitBox.bottom > box.top) { finish(); break }
        }
      }
      draw()
      frame = requestAnimationFrame(tick)
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.code === 'ArrowUp') { event.preventDefault(); if (!event.repeat) jump() }
    }
    resize(); frame = requestAnimationFrame(tick)
    const observer = new ResizeObserver(resize); observer.observe(canvas)
    window.addEventListener('keydown', onKey)
    const visibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', visibility)
    canvas.addEventListener('pointerdown', jump)
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', visibility); canvas.removeEventListener('pointerdown', jump)
      if (audio) void audio.close()
    }
  }, [])

  return <main className="bunny-page">
    <div className="bunny-top"><Link className="bunny-back" to="/">← Arcade</Link><div className="bunny-title"><span>🌼</span><h1>Bunny Hop</h1><span>🥕</span></div><button className="bunny-sound" onClick={toggleMute} aria-label={muted ? 'Unmute game sounds' : 'Mute game sounds'} aria-pressed={muted}><Speaker muted={muted}/><span>Sound {muted ? 'off' : 'on'}</span></button></div>
    <div className="bunny-scoreline"><span>⭐ SCORE <strong>{score}</strong></span><span className="bunny-hint">Tap the meadow or press space to hop</span><span>🏆 BEST <strong>{best}</strong></span></div>
    <div className="bunny-board"><canvas ref={canvasRef} aria-label="Bunny Hop game. Tap or press Space to jump over garden obstacles." role="img"/><div className="bunny-controls"><button disabled={paused} className="hop-button" onPointerDown={event => { event.preventDefault(); canvasRef.current?.dispatchEvent(new PointerEvent('pointerdown')) }}>🐇 HOP!</button></div></div>
    <div className="bunny-actions"><button disabled={!started || paused} onClick={() => { if (!started || paused) return; setPaused(true) }}>Ⅱ Pause</button><button disabled={!paused} onClick={() => { if (!paused) return; setPaused(false) }}>▶ Resume</button><span>🌷 {gameOver ? 'Lovely hopping! Give it another go.' : 'Every hop is a fresh start!'}</span><Link to="/">Exit game</Link></div>
  </main>
}
