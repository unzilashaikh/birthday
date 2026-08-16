import { useState } from 'react'
import { playBlowSound, playFanfare } from '../utils/sound'
import './Cake.css'

export default function Cake({ onBlow }) {
  const [blownOut, setBlownOut] = useState(false)
  const [showSparkles, setShowSparkles] = useState(false)

  const handleBlowOut = () => {
    if (blownOut) return
    setBlownOut(true)
    playBlowSound()
    setTimeout(() => {
      playFanfare()
      setShowSparkles(true)
      if (onBlow) onBlow()
    }, 400)
  }

  return (
    <div className="cake-section">
      <div className="cake-wrapper" onClick={handleBlowOut} title="Blow out candles">
        <div className="sparkles-container">
          {showSparkles && (
            <>
              <span className="sparkle-particle p1">✨</span>
              <span className="sparkle-particle p2">✨</span>
              <span className="sparkle-particle p3">✨</span>
            </>
          )}
        </div>

        <div className="cake-3d">
          {/* Candles */}
          <div className="candles-row">
            {[1, 2, 3].map((id) => (
              <div key={id} className="candle">
                {!blownOut ? (
                  <div className="flame">
                    <div className="flame-core"></div>
                    <div className="flame-glow"></div>
                  </div>
                ) : (
                  <div className="smoke">
                    <div className="smoke-puff s1"></div>
                    <div className="smoke-puff s2"></div>
                  </div>
                )}
                <div className="wick"></div>
                <div className="candle-body"></div>
              </div>
            ))}
          </div>

          {/* Top Layer */}
          <div className="cake-layer layer-top">
            <div className="icing">
              <div className="drip d1"></div>
              <div className="drip d2"></div>
              <div className="drip d3"></div>
              <div className="drip d4"></div>
            </div>
            <div className="cream-dots">
              <span className="cream-dot"></span>
              <span className="cream-dot"></span>
              <span className="cream-dot"></span>
            </div>
          </div>

          {/* Middle Layer */}
          <div className="cake-layer layer-mid">
            <div className="frosting-line"></div>
          </div>

          {/* Bottom Layer */}
          <div className="cake-layer layer-bottom">
            <div className="cute-pattern">
              <span className="pattern-dot"></span>
              <span className="pattern-dot"></span>
              <span className="pattern-dot"></span>
            </div>
          </div>

          {/* Plate */}
          <div className="cake-plate"></div>
        </div>
      </div>

      <div className="cake-actions">
        <button
          className={`blow-btn ${blownOut ? 'blown' : ''}`}
          onClick={handleBlowOut}
        >
          {blownOut ? 'Wish Made! Candles Blown' : 'Blow Out The Candles'}
        </button>
      </div>
    </div>
  )
}
