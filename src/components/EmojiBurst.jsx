import './EmojiBurst.css'

const EMOJIS = ['🎉', '🎂', '🦄', '🍕', '👻', '💃', '🤪', '✨', '🎈', '🦋', '🍩', '🎸']

export default function EmojiBurst({ bursts }) {
  return (
    <div className="emoji-burst-layer" aria-hidden="true">
      {bursts.map((burst) =>
        burst.items.map((item) => (
          <span
            key={item.id}
            className="emoji-burst__item"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              animationDelay: `${item.delay}s`,
              fontSize: `${item.size}rem`,
            }}
          >
            {item.emoji}
          </span>
        ))
      )}
    </div>
  )
}

export function createBurst(count = 12) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${Date.now()}-${i}`,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    x: 10 + Math.random() * 80,
    y: 20 + Math.random() * 50,
    delay: Math.random() * 0.3,
    size: 1.2 + Math.random() * 1.5,
  }))
}
