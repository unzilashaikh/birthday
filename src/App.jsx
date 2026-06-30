import { useState, useEffect, useRef, useCallback } from 'react'
import Confetti from './components/Confetti'
import Balloons from './components/Balloons'
import FloatingHearts from './components/FloatingHearts'
import LoveReveal from './components/LoveReveal'
import './App.css'

const NO_TEASE = [
  'Nice try 😏',
  'Nope, not happening!',
  'The No button said no lol',
  'Catch me if you can~',
  'Wrong button bestie 💅',
  'Yes is right there 👉',
]

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [noPos, setNoPos] = useState({ x: 180, y: 10 })
  const [noScale, setNoScale] = useState(1)
  const [dodgeCount, setDodgeCount] = useState(0)
  const arenaRef = useRef(null)
  const noRef = useRef(null)
  const noPosRef = useRef({ x: 180, y: 10 })
  const lastDodge = useRef(0)

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 400)
    return () => clearTimeout(timer)
  }, [])

  const dodgeNo = useCallback(() => {
    if (Date.now() - lastDodge.current < 120) return
    lastDodge.current = Date.now()

    const arena = arenaRef.current
    const btn = noRef.current
    if (!arena || !btn) return

    const maxX = arena.clientWidth - btn.offsetWidth - 8
    const maxY = arena.clientHeight - btn.offsetHeight - 8
    const prev = noPosRef.current

    let x, y, tries = 0
    do {
      x = 8 + Math.random() * Math.max(maxX, 0)
      y = 8 + Math.random() * Math.max(maxY, 0)
      tries++
    } while (tries < 10 && Math.abs(x - prev.x) < 50 && Math.abs(y - prev.y) < 40)

    noPosRef.current = { x, y }
    setNoPos({ x, y })
    setNoScale((s) => Math.max(0.45, s - 0.07))
    setDodgeCount((c) => c + 1)
  }, [])

  const handleArenaMove = useCallback((e) => {
    const btn = noRef.current
    if (!btn) return

    const rect = btn.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy)

    if (dist < 75) dodgeNo()
  }, [dodgeNo])

  const handleYes = () => {
    setAccepted(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    <div className={`app ${accepted ? 'app--celebrating' : ''}`}>
      <div className="hearts" aria-hidden="true" />
      <Balloons />
      {accepted && <FloatingHearts />}
      {showConfetti && <Confetti />}

      <main className={`card ${revealed ? 'card--visible' : ''}`}>
        <div className="cake-wrap">
          <div className="cake" aria-hidden="true">
            <div className="cake__candle">
              <div className="cake__flame" />
            </div>
            <div className="cake__layer cake__layer--top" />
            <div className="cake__layer cake__layer--mid" />
            <div className="cake__layer cake__layer--bottom" />
          </div>
        </div>

        <p className="card__label">✨ your special day ✨</p>
        <h1 className="card__title">Happy Birthday!</h1>
        <h3 className="card__title">Shaikh Minhaj Uddin</h3>

        {!accepted ? (
          <div className="celebrate-ask">
            <h2 className="celebrate-ask__question">
              Will you celebrate it with me?
            </h2>
            <p className="celebrate-ask__hint">pick wisely… 👀</p>

            <div
              className="celebrate-ask__arena"
              ref={arenaRef}
              onMouseMove={handleArenaMove}
            >
              <button className="yes-btn" onClick={handleYes}>
                Yes! 💕
              </button>

              <button
                ref={noRef}
                className="no-btn"
                style={{
                  left: `${noPos.x}px`,
                  top: `${noPos.y}px`,
                  transform: `scale(${noScale})`,
                }}
                onMouseEnter={dodgeNo}
                onTouchStart={(e) => {
                  e.preventDefault()
                  dodgeNo()
                }}
                onClick={(e) => e.preventDefault()}
              >
                No
              </button>
            </div>

            {dodgeCount > 0 && (
              <p className="celebrate-ask__tease">
                {NO_TEASE[(dodgeCount - 1) % NO_TEASE.length]}
              </p>
            )}
          </div>
        ) : (
          <LoveReveal />
        )}
      </main>

      <footer className="footer">
        Made with love — Unzila 💕
      </footer>
    </div>
  )
}
