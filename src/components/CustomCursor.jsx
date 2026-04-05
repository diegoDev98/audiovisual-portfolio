import { useState, useEffect, useRef, useCallback } from 'react'

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [trail, setTrail] = useState([])
  const [cursorMode, setCursorMode] = useState('default') // 'default', 'script', 'typewriter', 'film'

  const lastTrailTime = useRef(0)
  const animationFrameId = useRef(null)

  // Throttled cursor mode detection
  const updateCursorMode = useCallback((target) => {
    // Check for screenwriting-specific sections
    if (target.closest('#guiones')) {
      setCursorMode('script')
    } else if (target.closest('[style*="linear-gradient(135deg, #1a1a2e"]') ||
               target.style.fontFamily?.includes('Courier')) {
      setCursorMode('typewriter')
    } else if (target.textContent?.includes('🎬') || target.textContent?.includes('🎭')) {
      setCursorMode('film')
    } else {
      setCursorMode('default')
    }

    // Check for interactive elements - improved navigation detection
    const isInteractive = target.tagName === 'BUTTON' ||
                         target.tagName === 'A' ||
                         target.classList.contains('btn-primary') ||
                         target.classList.contains('btn-secondary') ||
                         target.closest('button') ||
                         target.closest('a') ||
                         target.closest('nav') ||  // Better navigation detection
                         target.closest('[role="navigation"]') ||
                         target.closest('[role="menuitem"]')

    setIsHovering(isInteractive)
  }, [])

  useEffect(() => {
    const updateMousePosition = (e) => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }

      animationFrameId.current = requestAnimationFrame(() => {
        const newPosition = { x: e.clientX, y: e.clientY }
        setMousePosition(newPosition)

        // Optimize trail creation - only add every 16ms (60fps)
        const now = Date.now()
        if (now - lastTrailTime.current > 16) {
          setTrail(prev => {
            const filtered = prev.filter(point => now - point.id < 200) // Shorter trail life
            return [...filtered, { ...newPosition, id: now }].slice(-3) // Only 3 trail points
          })
          lastTrailTime.current = now
        }

        // Update cursor mode less frequently - with better element detection
        const target = e.target || document.elementFromPoint(e.clientX, e.clientY)
        if (target) {
          updateCursorMode(target)
        }
      })
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Add mouse enter/leave handlers for better navigation detection
    const handleMouseOver = (e) => {
      const target = e.target
      if (target) {
        updateCursorMode(target)
      }
    }

    document.addEventListener('mousemove', updateMousePosition, { passive: true })
    document.addEventListener('mousedown', handleMouseDown, { passive: true })
    document.addEventListener('mouseup', handleMouseUp, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current)
      }
      document.removeEventListener('mousemove', updateMousePosition)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseOver)
    }
  }, [updateCursorMode])

  return (
    <>
      {/* Hide default cursor */}
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      {/* Optimized ink trail */}
      {trail.map((point, index) => {
        const getTrailColor = () => {
          switch(cursorMode) {
            case 'script': return '251, 191, 36' // yellow
            case 'typewriter': return '239, 68, 68' // red
            case 'film': return '59, 130, 246' // blue
            default: return '237, 95, 255' // purple
          }
        }

        const opacity = 0.2 + (index / trail.length) * 0.4
        const scale = 0.4 + (index / trail.length) * 0.6

        return (
          <div
            key={point.id}
            className="fixed pointer-events-none z-[10000]"
            style={{
              left: point.x - 2,
              top: point.y - 2,
              width: '4px',
              height: '4px',
              background: `rgba(${getTrailColor()}, ${opacity})`,
              borderRadius: '50%',
              transform: `scale(${scale})`,
              willChange: 'transform, opacity'
            }}
          />
        )
      })}

      {/* Main cursor */}
      <div
        className="fixed pointer-events-none z-[100001]"
        style={{
          left: mousePosition.x - 16,
          top: mousePosition.y - 16,
          transform: `scale(${isClicking ? 0.8 : isHovering ? 1.2 : 1}) rotate(${isClicking ? '3deg' : '0deg'})`,
          transition: 'transform 0.1s ease-out',
          willChange: 'transform'
        }}
      >
        {/* Simplified cursor base */}
        <div className="relative w-8 h-8">
          {/* Main cursor key */}
          <div
            className="w-6 h-6 rounded-sm border-2 border-gray-800 shadow-lg"
            style={{
              background: isClicking
                ? 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)'
                : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
              transition: 'background 0.1s ease-out'
            }}
          >
            {/* Icon */}
            <div className="flex items-center justify-center h-full">
              <span
                className={`text-xs font-bold ${
                  isClicking ? 'text-white' : 'text-gray-800'
                }`}
                style={{
                  fontFamily: 'Courier New, monospace',
                  transition: 'color 0.1s ease-out'
                }}
              >
                {cursorMode === 'script' ? '📝' :
                 cursorMode === 'typewriter' ? '⌨' :
                 cursorMode === 'film' ? '🎬' :
                 isHovering ? '✦' : 'A'}
              </span>
            </div>
          </div>

          {/* Simplified floating elements - only show on hover */}
          {isHovering && (
            <>
              {/* Single floating paper */}
              <div
                className="absolute -top-2 -right-2 w-3 h-4 bg-white border border-gray-300 rounded-sm shadow-sm"
                style={{
                  background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                  animation: 'cursorFloat 2s ease-in-out infinite'
                }}
              >
                <div className="p-0.5">
                  <div className="w-full h-0.5 bg-gray-400 mb-0.5 opacity-60"></div>
                  <div className="w-2/3 h-0.5 bg-gray-400 opacity-60"></div>
                </div>
              </div>

              {/* Mode-specific accent */}
              {cursorMode === 'script' && (
                <div
                  className="absolute -top-2 -left-1 w-1.5 h-1.5 bg-yellow-400 rounded-full"
                  style={{
                    boxShadow: '0 0 6px rgba(251, 191, 36, 0.6)',
                    animation: 'cursorPulse 1.5s ease-in-out infinite'
                  }}
                />
              )}

              {cursorMode === 'typewriter' && (
                <div
                  className="absolute -left-3 top-1 w-1 h-1 bg-red-500 rounded-full"
                  style={{
                    animation: 'cursorBlink 1s infinite'
                  }}
                />
              )}

              {cursorMode === 'film' && (
                <div
                  className="absolute -bottom-2 -left-3 w-3 h-1.5 bg-black border border-gray-600 rounded-sm"
                  style={{
                    background: 'linear-gradient(90deg, #000 0%, #333 50%, #000 100%)'
                  }}
                >
                  <div className="flex justify-center items-center h-full">
                    <div className="w-0.5 h-0.5 bg-white rounded-full"></div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* Simplified cursor line */}
          <div
            className="absolute -right-1 top-1 w-0.5 h-4"
            style={{
              background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)',
              animation: 'blink 1.5s infinite'
            }}
          />

          {/* Click effect */}
          {isClicking && (
            <div
              className="absolute inset-0 rounded-full border-2"
              style={{
                borderColor: '#ed5fff',
                animation: 'ping 0.2s ease-out'
              }}
            />
          )}
        </div>
      </div>

      {/* Simplified hover glow effect */}
      {isHovering && (
        <div
          className="fixed pointer-events-none z-[100000]"
          style={{
            left: mousePosition.x - 20,
            top: mousePosition.y - 20,
            width: '40px',
            height: '40px',
            background: 'radial-gradient(circle, rgba(237, 95, 255, 0.15) 0%, transparent 60%)',
            borderRadius: '50%',
            animation: 'cursorPulse 2s ease-in-out infinite',
            willChange: 'transform, opacity'
          }}
        />
      )}
    </>
  )
}

export default CustomCursor
