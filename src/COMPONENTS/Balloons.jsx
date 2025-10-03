import React from 'react'
import './Balloons.css'

const Balloons = () => {
  const balloons = [
    { color: 'linear-gradient(135deg, #ff6b6b, #ff8fab)', size: 1, delay: 0, left: '10%' },
    { color: 'linear-gradient(135deg, #ffd166, #ff9f1c)', size: 1.2, delay: 0.3, left: '25%' },
    { color: 'linear-gradient(135deg, #7bdff6, #2dd4bf)', size: 0.9, delay: 0.6, left: '40%' },
    { color: 'linear-gradient(135deg, #c8b6ff, #bbadff)', size: 1.1, delay: 0.9, left: '55%' },
    { color: 'linear-gradient(135deg, #ffa8a8, #ff6b6b)', size: 0.8, delay: 1.2, left: '70%' },
    { color: 'linear-gradient(135deg, #a0e7ff, #7bdff6)', size: 1.3, delay: 1.5, left: '85%' },
    { color: 'linear-gradient(135deg, #b5e48c, #99d98c)', size: 1, delay: 1.8, left: '20%' },
    { color: 'linear-gradient(135deg, #ffafcc, #ffc8dd)', size: 1.1, delay: 2.1, left: '65%' }
  ]

  return (
    <div className="balloons-container" aria-hidden="true">
      {balloons.map((balloon, index) => (
        <div
          key={index}
          className="balloon"
          style={{
            background: balloon.color,
            width: `${balloon.size * 60}px`,
            height: `${balloon.size * 80}px`,
            left: balloon.left,
            animationDelay: `${balloon.delay}s`,
            animationDuration: `${8 + index * 0.5}s`
          }}
        />
      ))}
    </div>
  )
}

export default Balloons