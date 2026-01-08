import { useState } from 'react'

export default function useAnimation() {
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleAnimation = () => {
    setIsPlaying(prev => !prev)
  }

  const startAnimation = () => {
    setIsPlaying(true)
  }

  const stopAnimation = () => {
    setIsPlaying(false)
  }

  return {
    isPlaying,
    toggleAnimation,
    startAnimation,
    stopAnimation
  }
}
