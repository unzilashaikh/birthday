import './FloatingHearts.css'

const HEARTS = ['💕', '💖', '💗', '💝', '🩷', '✨', '🌸']

export default function FloatingHearts() {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="floating-hearts__item"
          style={{
            left: `${5 + (i * 5.2) % 90}%`,
            animationDelay: `${(i * 0.7) % 5}s`,
            animationDuration: `${4 + (i % 3)}s`,
            fontSize: `${0.9 + (i % 3) * 0.35}rem`,
          }}
        >
          {HEARTS[i % HEARTS.length]}
        </span>
      ))}
    </div>
  )
}
