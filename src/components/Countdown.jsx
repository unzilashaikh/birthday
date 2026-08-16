import { useState, useEffect } from 'react'
import { playBeep, playFanfare } from '../utils/sound'
import './Countdown.css'

export default function Countdown({ onComplete }) {
  const [count, setCount] = useState(3)

  useEffect(() => {
    playBeep(523.25, 0.2)

    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) {
          playBeep(prev === 3 ? 659.25 : 783.99, 0.2)
          return prev - 1
        } else {
          clearInterval(interval)
          playFanfare()
          setTimeout(() => {
            onComplete()
          }, 800)
          return 0
        }
      })
    }, 1200)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="countdown-overlay">
      <div className="blinking-background">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
      </div>

      <div className="countdown-container">
        <div className="countdown-header">
          Get Ready for Something Special
        </div>

        <div className="number-ring-wrapper">
          <div className="glowing-ring"></div>
          {count > 0 ? (
            <div key={count} className="countdown-number animate-pop">
              {count}
            </div>
          ) : (
            <div className="countdown-number animate-reveal">
              ✨
            </div>
          )}
        </div>

        <p className="countdown-subtext">
          {count > 0 ? "Counting down to celebration" : "Let's Celebrate!"}
        </p>

        <button className="skip-btn" onClick={onComplete}>
          Skip Intro
        </button>
      </div>
    </div>
  )
}
