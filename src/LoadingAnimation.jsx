import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from './context/ThemeContext'

function LoadingAnimation({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const { isDark, colors } = useTheme()

  const steps = [
    'Welcome to AKINAVIC',
    'Preparing luxury experience...',
    'Loading premium amenities...',
    'Almost ready...'
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => onComplete(), 1000)
          return 100
        }
        return prev + 2.5
      })
    }, 80)

    const stepTimer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 1000)

    return () => {
      clearInterval(timer)
      clearInterval(stepTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-slate-950"
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div 
            className="absolute inset-0"
            animate={{
              background: [
                'radial-gradient(circle at 30% 40%, rgba(245,158,11,0.15), transparent 70%)',
                'radial-gradient(circle at 70% 60%, rgba(234,88,12,0.15), transparent 70%)',
                'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.10), transparent 70%)'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full opacity-40 bg-amber-400"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
                scale: 0
              }}
              animate={{
                y: -50,
                scale: [0, 1, 0],
                opacity: [0, 0.6, 0]
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeOut"
              }}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-8 max-w-lg">
          {/* Custom Hotel Icon/Logo */}
          <motion.div
            initial={{ scale: 0, rotateY: -180 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-8 relative"
          >
            {/* Hotel Building Icon */}
            <motion.div 
              className="relative mx-auto w-24 h-24 mb-4"
              animate={{ 
                rotateY: [0, 5, 0, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              {/* Building Base */}
              <div 
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-20 rounded-t-lg border-2 border-amber-400"
                style={{ 
                  backgroundColor: colors.bg.card,
                  boxShadow: '0 0 20px rgba(245,158,11,0.4)'
                }}
              >
                {/* Windows */}
                <div className="grid grid-cols-3 gap-1 p-2 h-full">
                  {[...Array(9)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="rounded-sm bg-amber-400"
                      animate={{ 
                        opacity: [0.3, 1, 0.3],
                        backgroundColor: ['#f59e0b', '#ea580c', '#f59e0b']
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        delay: i * 0.2 
                      }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Crown/Roof */}
              <motion.div 
                className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 rotate-45 border-2 bg-amber-400 border-orange-500"
                style={{ 
                  boxShadow: '0 0 15px rgba(245,158,11,0.6)'
                }}
                animate={{ rotate: [45, 50, 45, 40, 45] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(245,158,11,0.3)',
                    '0 0 40px rgba(245,158,11,0.6)',
                    '0 0 20px rgba(245,158,11,0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Hotel Name */}
            <motion.h1
              className="text-4xl md:text-5xl font-black mb-2 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"
              animate={{
                textShadow: [
                  '0 0 20px rgba(245,158,11,0.4)',
                  '0 0 30px rgba(245,158,11,0.8)',
                  '0 0 20px rgba(245,158,11,0.4)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              AKINAVIC
            </motion.h1>
            
            {/* Decorative Line */}
            <motion.div
              className="w-20 h-0.5 mx-auto rounded-full mb-2 bg-amber-400"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ delay: 0.8, duration: 1 }}
            />
            
            {/* Stars */}
            <motion.div 
              className="flex justify-center gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  className="text-lg text-amber-400"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    delay: i * 0.1 
                  }}
                >
                  ⭐
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Loading Message */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <p className="text-xl font-semibold" style={{ color: colors.text.primary }}>
              {steps[currentStep]}
            </p>
          </motion.div>

          {/* Enhanced Progress Bar */}
          <div className="relative mb-8">
            {/* Background */}
            <div 
              className="w-full h-3 rounded-full overflow-hidden border border-amber-400/30"
              style={{ backgroundColor: colors.bg.secondary }}
            >
              {/* Progress Fill */}
              <motion.div
                className="h-full rounded-full relative overflow-hidden bg-gradient-to-r from-amber-400 to-orange-500"
                style={{ boxShadow: '0 0 15px rgba(245,158,11,0.6)' }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {/* Shimmer Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
            
            {/* Progress Percentage */}
            <motion.div
              className="absolute -top-8 text-sm font-bold text-amber-400"
              style={{ 
                left: `${progress}%`, 
                transform: 'translateX(-50%)' 
              }}
              animate={{ left: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {Math.round(progress)}%
            </motion.div>
          </div>

          {/* Rotating Elements */}
          <div className="flex justify-center items-center gap-4 mb-6">
            <motion.div
              className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="w-6 h-6 border-2 border-orange-500 border-r-transparent rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="w-4 h-4 border-2 border-amber-400 border-b-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Luxury Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-base font-light tracking-wider" 
            style={{ color: colors.text.secondary }}
          >
            Luxury Hospitality at Its Finest
          </motion.p>

          {/* Completion Animation */}
          <AnimatePresence>
            {progress >= 100 && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mt-6"
              >
                <motion.div
                  className="text-3xl"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ duration: 1, repeat: 2 }}
                >
                  ✨
                </motion.div>
                <motion.p
                  className="text-lg font-bold mt-2 text-amber-400"
                  animate={{
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  Ready to Experience Luxury!
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default LoadingAnimation