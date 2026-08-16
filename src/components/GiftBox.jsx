import { useState } from 'react'
import { playFanfare } from '../utils/sound'
import './GiftBox.css'

export default function GiftBox() {
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    if (!open) {
      setOpen(true)
      playFanfare()
    }
  }

  return (
    <div className="gift-section">
      <h3 className="gift-heading">A Surprise Gift For You</h3>
      <p className="gift-subtext">Click the box to unwrap your birthday surprise</p>

      <div className={`gift-box ${open ? 'opened' : ''}`} onClick={handleOpen}>
        <div className="gift-lid">
          <div className="lid-ribbon"></div>
          <div className="bow">
            <div className="bow-left"></div>
            <div className="bow-right"></div>
          </div>
        </div>

        <div className="gift-body">
          <div className="body-ribbon"></div>
        </div>

        {open && (
          <div className="surprise-pop animate-pop-up">
            <div className="surprise-card">
              <h4>Special Message</h4>
              <p>
                “Shaikh Minhaj Uddin, may all your dreams turn into reality this year. Stay blessed, stay healthy, and keep spreading happiness everywhere.”
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
