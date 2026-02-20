import React from 'react'
import { useTheme } from '../context/ThemeContext'

const BrandLogo = ({ size = 'default', showTagline = false, className = '' }) => {
  const { isDark } = useTheme()
  
  const sizes = {
    small: 'text-xl',
    default: 'text-2xl sm:text-3xl',
    large: 'text-4xl sm:text-5xl md:text-6xl',
    hero: 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl'
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Main Logo */}
      <div className={`font-black tracking-wider ${sizes[size]} text-amber-400`}>
        <span className="relative">
          AKINAVIC
          {/* Luxury accent */}
          <div className="absolute -top-1 -right-2 w-2 h-2 bg-amber-400 rounded-full opacity-80"></div>
        </span>
      </div>
      
      {/* Brand Tagline */}
      {showTagline && (
        <div className="mt-2 text-center">
          <p className={`text-sm font-medium tracking-widest uppercase ${
            isDark ? 'text-amber-300/80' : 'text-amber-600/80'
          }`}>
            Where Luxury Meets Excellence
          </p>
        </div>
      )}
    </div>
  )
}

export default BrandLogo