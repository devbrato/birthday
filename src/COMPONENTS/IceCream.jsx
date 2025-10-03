import React from 'react'
import './IceCream.css'

const IceCream = () => {
  const iceCreams = [
    { 
      type: 'cone', 
      flavors: ['#FFB5C2', '#FF6B8B'], 
      left: '8%', 
      bottom: '15%', 
      delay: 0,
      sprinkles: true,
      name: 'Strawberry'
    },
    { 
      type: 'sundae', 
      flavors: ['#8ECAE6', '#219EBC', '#FFB703'], 
      left: '25%', 
      bottom: '12%', 
      delay: 0.3,
      cherry: true,
      name: 'Blueberry Swirl'
    },

    { 
      type: 'sundae', 
      flavors: ['#FFD166', '#FF9F1C', '#FF6B6B'], 
      left: '75%', 
      bottom: '16%', 
      delay: 1.2,
      cherry: true,
      name: 'Sunset Delight'
    },
    { 
      type: 'popsicle', 
      flavors: ['#CDB4DB', '#B388EB', '#9B5DE5'], 
      left: '15%', 
      bottom: '22%', 
      delay: 1.5,
      stick: true,
      name: 'Grape Dream'
    },
    { 
      type: 'cone', 
      flavors: ['#FFAFCC', '#FFC8DD', '#FF8FAB'], 
      left: '85%', 
      bottom: '20%', 
      delay: 1.8,
      sprinkles: true,
      name: 'Cotton Candy'
    },
    { 
      type: 'sundae', 
      flavors: ['#FDFFB6', '#FFD6FF', '#CAFFBF'], 
      left: '35%', 
      bottom: '24%', 
      delay: 2.1,
      cherry: false,
      name: 'Rainbow Swirl'
    }
  ]

  return (
    <div className="ice-creams-container" aria-hidden="true">
      {iceCreams.map((iceCream, index) => (
        <div
          key={index}
          className={`ice-cream ${iceCream.type}`}
          style={{
            left: iceCream.left,
            bottom: iceCream.bottom,
            animationDelay: `${iceCream.delay}s`
          }}
        >
          {iceCream.type === 'cone' && (
            <div className="cone-wrapper">
              <div className="scoops">
                {iceCream.flavors.map((color, scoopIndex) => (
                  <div 
                    key={scoopIndex}
                    className={`scoop scoop-${scoopIndex + 1}`}
                    style={{ 
                      background: `linear-gradient(135deg, ${color} 0%, ${color}DD 50%, ${color}AA 100%)`,
                      boxShadow: `inset -3px -3px 10px rgba(0,0,0,0.1), 2px 2px 8px rgba(0,0,0,0.2)`
                    }}
                  >
                    <div className="scoop-texture"></div>
                    {iceCream.sprinkles && scoopIndex === 0 && (
                      <div className="sprinkles">
                        {Array.from({ length: 12 }).map((_, i) => (
                          <div 
                            key={i} 
                            className={`sprinkle sprinkle-${i + 1}`}
                            style={{
                              background: i % 3 === 0 ? '#FF6B6B' : i % 3 === 1 ? '#FFD166' : '#7BDFF6'
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="cone">
                <div className="cone-pattern"></div>
              </div>
              <div className="ice-cream-name">{iceCream.name}</div>
            </div>
          )}
          
          {iceCream.type === 'sundae' && (
            <div className="sundae-wrapper">
              <div className="bowl">
                <div className="bowl-reflection"></div>
              </div>
              <div className="sundae-scoops">
                {iceCream.flavors.map((color, scoopIndex) => (
                  <div 
                    key={scoopIndex}
                    className={`sundae-scoop scoop-${scoopIndex + 1}`}
                    style={{ 
                      background: `linear-gradient(135deg, ${color} 0%, ${color}DD 50%, ${color}AA 100%)`
                    }}
                  >
                    <div className="scoop-swirl"></div>
                  </div>
                ))}
              </div>
              {iceCream.cherry && (
                <div className="cherry">
                  <div className="cherry-stem"></div>
                  <div className="cherry-highlight"></div>
                </div>
              )}
              <div className="ice-cream-name">{iceCream.name}</div>
            </div>
          )}
          
          {iceCream.type === 'popsicle' && (
            <div className="popsicle-wrapper">
              <div 
                className="popsicle-ice"
                style={{ 
                  background: `linear-gradient(135deg, ${iceCream.flavors.join(', ')})` 
                }}
              >
                <div className="popsicle-drip"></div>
                <div className="popsicle-highlight"></div>
              </div>
              {iceCream.stick && (
                <div className="popsicle-stick">
                  <div className="stick-grain"></div>
                </div>
              )}
              <div className="ice-cream-name">{iceCream.name}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default IceCream