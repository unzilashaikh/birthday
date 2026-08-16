import { useState } from 'react'
import './QuoteCard.css'

const QUOTES = [
  {
    text: "Dear Shaikh Minhaj Uddin, may your special day be overflowing with endless joy, laughter, and magical moments. You deserve all the happiness in the world.",
    tag: "A Special Wish For You"
  },
  {
    text: "To the amazing birthday boy, Shaikh Minhaj Uddin. May this new chapter bring you unlimited success, great health, and unforgettable memories. Keep shining bright.",
    tag: "Endless Blessing"
  },
  {
    text: "Count your life by smiles, not tears. Count your age by friends, not years. Happy Birthday to an awesome person, Shaikh Minhaj Uddin.",
    tag: "Loving Thought"
  },
  {
    text: "May your heart always be filled with happiness and your life with endless love. Wishing you the happiest birthday ever, Shaikh Minhaj Uddin.",
    tag: "Heartfelt Wishes"
  }
]

export default function QuoteCard() {
  const [index, setIndex] = useState(0)

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % QUOTES.length)
  }

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length)
  }

  return (
    <div className="quote-card-container">
      <div className="quote-badge">
        <span>{QUOTES[index].tag}</span>
      </div>

      <div className="quote-content">
        <span className="quote-icon open">“</span>
        <p key={index} className="quote-text animate-fade-in">
          {QUOTES[index].text}
        </p>
        <span className="quote-icon close">”</span>
      </div>

      <div className="quote-footer">
        <button className="quote-nav-btn" onClick={handlePrev} title="Previous Wish">
          ❮
        </button>
        <div className="quote-dots">
          {QUOTES.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button className="quote-nav-btn" onClick={handleNext} title="Next Wish">
          ❯
        </button>
      </div>

      <button className="surprise-quote-btn" onClick={handleNext}>
        Show Another Wish
      </button>
    </div>
  )
}
