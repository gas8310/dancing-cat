import React, { useEffect, useRef } from 'react'

export default function AnimationControls({ isPlaying, onToggle }) {
  const buttonRef = useRef(null)

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Check if it's space or enter key
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        onToggle()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [onToggle])

  return (
    <div className="controls-container" role="region" aria-label="Animation controls">
      <button
        ref={buttonRef}
        onClick={onToggle}
        className="control-button"
        aria-label={isPlaying ? 'Pause dancing animation' : 'Start dancing animation'}
        aria-pressed={isPlaying}
      >
        {isPlaying ? '⏸ Pause' : '▶ Play'}
      </button>
      <div aria-live="polite" className="sr-only">
        {isPlaying ? 'Animation is playing' : 'Animation is paused'}
      </div>
    </div>
  )
}

/* Inline styles for controls */
const styles = `
.controls-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.control-button {
  min-width: 120px;
  min-height: 48px;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: 2px solid white;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  touch-action: manipulation;
  outline: none;
}

.control-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.control-button:active {
  transform: scale(0.95);
}

.control-button:focus {
  outline: 3px solid rgba(255, 255, 255, 0.8);
  outline-offset: 2px;
}

.control-button[aria-pressed="true"] {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
}

/* Screen reader only text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

@media (max-width: 768px) {
  .control-button {
    min-width: 100px;
    min-height: 44px;
    padding: 10px 20px;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .control-button {
    transition: none;
  }

  .control-button:hover {
    transform: none;
  }

  .control-button:active {
    transform: none;
  }
}
`

// Inject styles if not already present
if (typeof document !== 'undefined' && !document.getElementById('controls-styles')) {
  const styleSheet = document.createElement('style')
  styleSheet.id = 'controls-styles'
  styleSheet.textContent = styles
  document.head.appendChild(styleSheet)
}
