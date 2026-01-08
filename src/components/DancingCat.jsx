import React from 'react'
import catSvg from '../assets/images/cat.svg'
import '../styles/animations.css'

export default function DancingCat({ isPlaying }) {
  return (
    <div className={`cat-container ${isPlaying ? 'dancing' : ''}`}>
      <img
        src={catSvg}
        alt="Dancing cat illustration"
        role="img"
      />
    </div>
  )
}
