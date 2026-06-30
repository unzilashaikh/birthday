import './Balloons.css'

const BALLOONS = [
  { color: '#ffb6c1', left: '8%', delay: '0s' },
  { color: '#ffc0cb', left: '18%', delay: '0.5s' },
  { color: '#e8b4f8', left: '75%', delay: '0.3s' },
  { color: '#ffd1dc', left: '85%', delay: '0.8s' },
  { color: '#dda0dd', left: '92%', delay: '1s' },
]

export default function Balloons() {
  return (
    <div className="balloons" aria-hidden="true">
      {BALLOONS.map((b, i) => (
        <div
          key={i}
          className="balloon"
          style={{
            left: b.left,
            animationDelay: b.delay,
            '--balloon-color': b.color,
          }}
        >
          <div className="balloon__body" />
          <div className="balloon__string" />
        </div>
      ))}
    </div>
  )
}
