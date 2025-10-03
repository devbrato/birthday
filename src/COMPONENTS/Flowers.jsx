import React from 'react'

const Flowers = () => {
  const flowers = [
    { type: 'rose', color: '#ff6b6b', top: '5%', left: '5%', delay: 0 },
    { type: 'sunflower', color: '#ffd166', top: '15%', left: '85%', delay: 1 },
    { type: 'daisy', color: '#ffffff', top: '25%', left: '15%', delay: 2 },
    { type: 'tulip', color: '#ff8fab', top: '35%', left: '75%', delay: 3 },
    { type: 'lily', color: '#c8b6ff', top: '45%', left: '10%', delay: 4 },
    { type: 'orchid', color: '#bbadff', top: '55%', left: '90%', delay: 5 },
    { type: 'lavender', color: '#e0c3fc', top: '65%', left: '20%', delay: 6 },
    { type: 'peony', color: '#ffa8a8', top: '75%', left: '80%', delay: 7 }
  ]

  return (
    <div className="flowers-container" aria-hidden="true">
      {flowers.map((flower, index) => (
        <div
          key={index}
          className={`flower ${flower.type}`}
          style={{
            '--flower-color': flower.color,
            top: flower.top,
            left: flower.left,
            animationDelay: `${flower.delay}s`
          }}
        >
          <div className="petals">
            {Array.from({ length: flower.type === 'sunflower' ? 12 : 6 }).map((_, i) => (
              <div key={i} className={`petal p${i + 1}`} />
            ))}
          </div>
          <div className="center"></div>
          <div className="stem"></div>
          <div className="leaf"></div>
        </div>
      ))}
    </div>
  )
}

export default Flowers