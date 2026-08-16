import { useState } from 'react'
import './ReasonsDeck.css'

const REASONS = [
  {
    title: "Reason 1",
    front: "Your Kind Heart",
    back: "Shaikh Minhaj Uddin, your warmth and genuine kindness make the world a much brighter place."
  },
  {
    title: "Reason 2",
    front: "Your Beautiful Smile",
    back: "Your smile has the power to lift anyone's mood and light up any room instantly."
  },
  {
    title: "Reason 3",
    front: "Your Incredible Vibe",
    back: "The positive energy and happiness you bring into everyone's lives is truly contagious."
  },
  {
    title: "Reason 4",
    front: "Always Being There",
    back: "You are one of a kind. Thoughtful, caring, and deeply appreciated every single day."
  },
  {
    title: "Reason 5",
    front: "Simply Being You",
    back: "Never change. You are wonderful just the way you are, and you deserve all the love today."
  }
]

export default function ReasonsDeck() {
  const [flipped, setFlipped] = useState({})

  const toggleFlip = (index) => {
    setFlipped((prev) => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  return (
    <div className="reasons-section">
      <div className="reasons-header">
        <h3>5 Reasons You Are Special</h3>
        <p>Tap each card to flip and reveal a secret note</p>
      </div>

      <div className="reasons-grid">
        {REASONS.map((item, idx) => (
          <div
            key={idx}
            className={`reason-card ${flipped[idx] ? 'flipped' : ''}`}
            onClick={() => toggleFlip(idx)}
          >
            <div className="card-inner">
              <div className="card-front">
                <span className="reason-tag">{item.title}</span>
                <h4>{item.front}</h4>
                <span className="tap-hint">Tap to flip</span>
              </div>
              <div className="card-back">
                <p>{item.back}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
