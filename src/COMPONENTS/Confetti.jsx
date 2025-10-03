import React, { useRef, useEffect, useState } from 'react'

const Confetti = ({ trigger }) => {
  const canvasRef = useRef(null)
  const confettiPiecesRef = useRef([])
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    
    // Set canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement
      if (container) {
        canvas.width = container.clientWidth
        canvas.height = container.clientHeight
      }
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Confetti piece creation - more realistic
    const createConfettiPiece = () => {
      const shapes = ['circle', 'rect', 'star']
      const colors = [
        '#ff6b6b', '#ffd166', '#7bdff6', '#c8b6ff', 
        '#ff8fab', '#2dd4bf', '#ff9f1c', '#bbadff'
      ]
      
      return {
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 100, // Start above the screen
        size: Math.random() * 8 + 4, // Smaller sizes
        speed: Math.random() * 1 + 0.5, // Much slower
        angle: Math.random() * 360,
        rotation: Math.random() * 0.05 - 0.025, // Slower rotation
        rotationSpeed: Math.random() * 0.05 - 0.025,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        wobble: Math.random() * 2 - 1,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        opacity: Math.random() * 0.8 + 0.2
      }
    }

    // Draw a star shape
    const drawStar = (ctx, x, y, size) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.beginPath()
      for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2
        const x1 = size * Math.cos(angle)
        const y1 = size * Math.sin(angle)
        
        if (i === 0) {
          ctx.moveTo(x1, y1)
        } else {
          ctx.lineTo(x1, y1)
        }
        
        const nextAngle = ((i + 0.5) * 2 * Math.PI) / 5 - Math.PI / 2
        const x2 = (size / 2) * Math.cos(nextAngle)
        const y2 = (size / 2) * Math.sin(nextAngle)
        ctx.lineTo(x2, y2)
      }
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    // Update confetti animation
    const updateConfetti = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      const updatedPieces = confettiPiecesRef.current.map(piece => {
        // Update position with wobble
        const newY = piece.y + piece.speed
        const newX = piece.x + Math.sin(piece.angle * Math.PI / 180) * 0.5 + Math.sin(piece.wobble) * 0.3
        
        return {
          ...piece,
          x: newX,
          y: newY,
          angle: piece.angle + piece.rotation,
          wobble: piece.wobble + piece.wobbleSpeed,
          rotation: piece.rotation + piece.rotationSpeed * 0.1
        }
      }).filter(piece => piece.y < canvas.height + 100)

      // Draw all pieces
      updatedPieces.forEach(piece => {
        ctx.save()
        ctx.translate(piece.x, piece.y)
        ctx.rotate(piece.angle * Math.PI / 180)
        ctx.globalAlpha = piece.opacity
        ctx.fillStyle = piece.color
        
        switch (piece.shape) {
          case 'circle':
            ctx.beginPath()
            ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2)
            ctx.fill()
            break
          case 'rect':
            ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size)
            break
          case 'star':
            drawStar(ctx, 0, 0, piece.size / 2)
            break
        }
        
        ctx.restore()
      })

      confettiPiecesRef.current = updatedPieces

      // Continue animation if there are pieces
      if (updatedPieces.length > 0) {
        animationRef.current = requestAnimationFrame(updateConfetti)
      }
    }

    // Create confetti when triggered
    if (trigger) {
      const newPieces = Array.from({ length: 80 }, createConfettiPiece) // Fewer pieces
      confettiPiecesRef.current = [...confettiPiecesRef.current, ...newPieces]
      
      // Start animation if not already running
      if (!animationRef.current) {
        animationRef.current = requestAnimationFrame(updateConfetti)
      }
      
      // Add more confetti after delay for a shower effect
      setTimeout(() => {
        const morePieces = Array.from({ length: 40 }, createConfettiPiece)
        confettiPiecesRef.current = [...confettiPiecesRef.current, ...morePieces]
      }, 400)
      
      setTimeout(() => {
        const morePieces = Array.from({ length: 30 }, createConfettiPiece)
        confettiPiecesRef.current = [...confettiPiecesRef.current, ...morePieces]
      }, 800)
    }

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
        animationRef.current = null
      }
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [trigger])

  return (
    <canvas
      ref={canvasRef}
      className="confetti-canvas"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10
      }}
    />
  )
}

export default Confetti