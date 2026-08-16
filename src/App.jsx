import { useState } from 'react'
import Countdown from './components/Countdown'
import Cake from './components/Cake'
import QuoteCard from './components/QuoteCard'
import GiftBox from './components/GiftBox'
import ReasonsDeck from './components/ReasonsDeck'
import SecretLetter from './components/SecretLetter'
import VirtualHug from './components/VirtualHug'
import Confetti from './components/Confetti'
import Balloons from './components/Balloons'
import FloatingHearts from './components/FloatingHearts'
import { playFanfare } from './utils/sound'
import './App.css'

export default function App() {
  const [stage, setStage] = useState('countdown') // 'countdown' | 'celebrate'
  const [showConfetti, setShowConfetti] = useState(false)

  const handleCountdownComplete = () => {
    setStage('celebrate')
    setShowConfetti(true)
    playFanfare()
    setTimeout(() => setShowConfetti(false), 8000)
  }

  const handleReplayIntro = () => {
    setStage('countdown')
  }

  return (
    <div className="app-container">
      {/* Background Animated Elements */}
      <div className="ambient-glow glow-1"></div>
      <div className="ambient-glow glow-2"></div>

      {stage === 'countdown' ? (
        <Countdown onComplete={handleCountdownComplete} />
      ) : (
        <div className="celebration-wrapper animate-page-enter">
          <Balloons />
          <FloatingHearts />
          {showConfetti && <Confetti />}

          <header className="celebration-header">
            <div className="top-badge">
              <span>SPECIAL CELEBRATION</span>
            </div>
            
            <h1 className="hbd-title">
              Happy Birthday
            </h1>

            <div className="birthday-boy-name">
              Shaikh Minhaj Uddin
            </div>

            <p className="hbd-subtext">
              Wishing you a day filled with joy, laughter, and magical moments
            </p>
          </header>

          <main className="celebration-main">
            {/* Interactive Cake */}
            <Cake onBlow={() => setShowConfetti(true)} />

            {/* Secret Letter Modal */}
            <SecretLetter />

            {/* Loving Quotes Card */}
            <QuoteCard />

            {/* 5 Reasons Why You Are Special */}
            <ReasonsDeck />

            {/* Surprise Gift Box */}
            <GiftBox />

            {/* Send a Virtual Hug */}
            <VirtualHug />
          </main>

          <footer className="celebration-footer">
            <button className="replay-btn" onClick={handleReplayIntro}>
              Replay Countdown
            </button>
            <p className="footer-credits">Made with love for Shaikh Minhaj Uddin</p>
          </footer>
        </div>
      )}
    </div>
  )
}
