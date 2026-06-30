import { useState } from 'react'
import './LoveReveal.css'

const PROMISES = [
  { emoji: '🤗', text: 'Always here for you' },
  { emoji: '🌟', text: 'Your biggest fan' },
  { emoji: '🎂', text: 'Cake buddy forever' },
]

export default function LoveReveal() {
  const [hugs, setHugs] = useState(0)
  const [showExtra, setShowExtra] = useState(false)

  const handleHug = () => {
    setHugs((h) => h + 1)
    setShowExtra(true)
  }

  return (
    <div className="love-reveal">
      <div className="love-reveal__heart-wrap love-reveal__anim love-reveal__anim--1">
        <span className="love-reveal__heart">💕</span>
        <span className="love-reveal__spark love-reveal__spark--1">✨</span>
        <span className="love-reveal__spark love-reveal__spark--2">✨</span>
        <span className="love-reveal__spark love-reveal__spark--3">✨</span>
      </div>

      <p className="love-reveal__title love-reveal__anim love-reveal__anim--2">
        I'm so happy you said yes!
      </p>

      <div className="love-letter love-reveal__anim love-reveal__anim--3">
        <p className="love-letter__greeting">dear you,</p>
        <p className="love-letter__body">
          Celebrating with you means everything to me. Your smile, your laugh,
          the way you light up every room — you make ordinary days feel magical.
        </p>
        <p className="love-letter__body">
          Today is yours, but getting to share it with you? That's my
          favourite part. 💗
        </p>
        <p className="love-letter__sign">— with all my love</p>
      </div>

      <div className="love-reveal__promises love-reveal__anim love-reveal__anim--4">
        {PROMISES.map((p) => (
          <span key={p.text} className="love-promise">
            {p.emoji} {p.text}
          </span>
        ))}
      </div>

      <button className="hug-btn love-reveal__anim love-reveal__anim--5" onClick={handleHug}>
        🤗 Send a hug
      </button>

      {showExtra && (
        <p className="love-reveal__hug-msg love-reveal__anim">
          {hugs === 1 && 'Hug sent! Consider yourself squeezed 🤍'}
          {hugs === 2 && 'Another one!! You deserve all the hugs 🫶'}
          {hugs >= 3 && 'Okay infinite hugs unlocked forever 💞'}
        </p>
      )}

      <p className="love-reveal__footer-note love-reveal__anim love-reveal__anim--6">
        Let's make today the sweetest one yet 🎀
      </p>
    </div>
  )
}
