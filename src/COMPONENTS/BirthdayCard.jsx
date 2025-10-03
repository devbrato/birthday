import React, { useState, useRef, useEffect } from 'react'
import Confetti from './Confetti'
import Balloons from './Balloons'
import Flowers from './Flowers'
import IceCream from './IceCream'
import './BirthdayCard.css'

// Import your friend's image
import nehaPhoto from '../assets/neha.jpg'

const BirthdayCard = () => {
  const [friendName, setFriendName] = useState('NEHA')
  const [customMessage, setCustomMessage] = useState(` Distance means so little when someone means so much. 😂 May your day be as sweet as ice cream and as beautiful as flowers. Happy Birthday! 🎂 Dumboo `)
  const [photo, setPhoto] = useState(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const [typingText, setTypingText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Fallback photo in case your image doesn't load
  const fallbackPhoto = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&q=80"

  // Typewriter effect
  useEffect(() => {
    if (!customMessage) return

    setIsTyping(true)
    setTypingText('')
    let i = 0

    const timer = setInterval(() => {
      if (i < customMessage.length) {
        setTypingText(prev => prev + customMessage[i])
        i++
      } else {
        setIsTyping(false)
        clearInterval(timer)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [customMessage])

  // Auto-start confetti on load and load photo
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerConfetti()
    }, 1000)

    // Set your friend's photo
    setPhoto(nehaPhoto)

    return () => clearTimeout(timer)
  }, [])

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  const handleImageError = () => {
    console.error('Failed to load Neha photo, using fallback')
    setImageError(true)
    setPhoto(fallbackPhoto)
  }

  const playChime = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.setValueAtTime(660, ctx.currentTime)
      g.gain.setValueAtTime(0, ctx.currentTime)
      g.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.02)
      o.connect(g)
      g.connect(ctx.destination)
      o.start()
      o.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1)
      setTimeout(() => {
        o.stop()
        ctx.close()
      }, 1200)
    } catch (e) {
      console.warn('Audio blocked or unavailable')
    }
  }

  const triggerConfetti = () => {
    setShowConfetti(true)
    playChime()
    setTimeout(() => setShowConfetti(false), 4000)
  }

  return (
    <div className="birthday-card" onClick={triggerConfetti}>
      <Confetti trigger={showConfetti} />
      <Balloons />
      <Flowers />
      <IceCream />
      
      <div className="card-content">
        <div className="photo-section">
          <div className="photo-frame">
            {!imageLoaded && !imageError && (
              <div className="photo-loading">
                <div className="loading-spinner">✨</div>
                <p>Loading your beautiful photo...</p>
              </div>
            )}
            <img 
              src={photo || nehaPhoto} 
              alt={friendName}
              className={`friend-photo ${imageLoaded ? 'loaded' : ''}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
            <div className="photo-glow"></div>
          </div>
        </div>

        <div className="greeting-section">
          <h1 className="title">
            <span className="emoji">🎉</span>
            <span className="sparkle">✨</span>
            Happy Birthday
          </h1>
          
          <div className="name-container">
            <div className="friend-name">{friendName}</div>
            <div className="badge">You're Amazing! 💝</div>
          </div>

          <p className="subtitle">
            A magical birthday surprise made just for you! ✨
          </p>

          <div className="message-container">
            <p className="message">
              {typingText}
              {isTyping && <span className="cursor"></span>}
            </p>
          </div>

          <div className="controls">
            <button className="control-btn" onClick={triggerConfetti}>
              🎊 More Confetti
            </button>
            <button className="control-btn" onClick={playChime}>
              🔔 Play Chime
            </button>
          </div>

          <div className="hint">
            💡 Don't Worry YOU ARE STILL DUMBOO 😂!
          </div>
        </div>
      </div>
    </div>
  )
}

export default BirthdayCard