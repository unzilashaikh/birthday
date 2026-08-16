import { useState } from 'react'
import { playBeep } from '../utils/sound'
import './VirtualHug.css'

export default function VirtualHug() {
  const [hugCount, setHugCount] = useState(0)
  const [showToast, setShowToast] = useState(false)

  const handleSendHug = () => {
    setHugCount((prev) => prev + 1)
    playBeep(880, 0.25)
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 2500)
  }

  return (
    <div className="hug-container">
      <button className="hug-btn" onClick={handleSendHug}>
        Send a Virtual Hug
      </button>

      {showToast && (
        <div className="hug-toast animate-toast">
          Warm Virtual Hug Sent to Shaikh Minhaj Uddin ({hugCount})
        </div>
      )}
    </div>
  )
}
