import { useState } from 'react'
import { playFanfare } from '../utils/sound'
import './SecretLetter.css'

export default function SecretLetter() {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
    playFanfare()
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="letter-section">
      {!isOpen ? (
        <div className="envelope-teaser" onClick={handleOpen}>
          <div className="envelope-icon">✉️</div>
          <div className="teaser-text">
            <h4>A Secret Letter for Shaikh Minhaj Uddin</h4>
            <p>Tap to unseal and read</p>
          </div>
        </div>
      ) : (
        <div className="letter-modal-overlay" onClick={handleClose}>
          <div className="letter-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-letter-btn" onClick={handleClose}>
              ✕
            </button>
            <div className="wax-seal">👑</div>
            <div className="letter-body">
              <h3>Dear Shaikh Minhaj Uddin,</h3>
              <p>
                On this wonderful day, I want to take a moment to celebrate how incredibly special you are.
                Your smile, your laughter, and the kindness in your heart bring light to everyone lucky enough to know you.
              </p>
              <p>
                May this year ahead bring you closer to all your dreams, bless you with peace, health, and limitless joy.
                Always remember how much you are cherished and appreciated.
              </p>
              <p className="letter-signoff">
                Wishing you the happiest birthday ever!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
