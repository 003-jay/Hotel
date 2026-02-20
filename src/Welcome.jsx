import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from './context/ThemeContext'
import { trackUserActivity } from './utils/userTracking'

function Welcome() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const navigate = useNavigate()
  const { isDark, colors } = useTheme()

  // Single bright, clean hotel image
  const heroImage = 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&h=1080&fit=crop&q=80'

  const testimonials = [
    { text: "An absolutely magical experience. The attention to detail is unmatched.", author: "Sarah Johnson", role: "CEO, Tech Corp" },
    { text: "AKINAVIC redefined luxury for me. Every moment was pure perfection.", author: "Michael Chen", role: "Investment Banker" },
    { text: "The most exquisite hotel experience I've ever had. Simply breathtaking.", author: "Emma Williams", role: "Fashion Designer" }
  ]

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
    
    // Auto-rotate testimonials
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length)
    }, 6000)
    
    return () => {
      clearInterval(testimonialInterval)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-hidden relative bg-black">
      {/* Top Login/Signup Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-amber-400/20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-amber-400 font-bold text-lg">AKINAVIC HOTEL</div>
          <div className="flex gap-4">
            <motion.button 
              onClick={() => navigate('/login')}
              className="px-6 py-2 bg-transparent border border-amber-400/50 text-amber-400 font-semibold rounded-full hover:bg-amber-400/10 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Sign In
            </motion.button>
            <motion.button 
              onClick={() => navigate('/login')}
              className="px-6 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold rounded-full hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              Sign Up
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Animated Background Overlay */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-0"
        animate={{
          background: [
            'linear-gradient(45deg, rgba(217,119,6,0.1), rgba(234,88,12,0.05))',
            'linear-gradient(135deg, rgba(234,88,12,0.1), rgba(251,146,60,0.05))',
            'linear-gradient(225deg, rgba(251,146,60,0.1), rgba(217,119,6,0.05))'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Hero Section with Clean Background */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 overflow-hidden pt-20">
        {/* Single Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        
        {/* Clean Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        
        <div className="relative z-10 text-center space-y-12 max-w-6xl">
          {/* Luxury Brand Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="inline-block"
          >
            <div className="px-8 py-4 bg-gradient-to-r from-amber-500/20 to-orange-600/20 border border-amber-400/50 rounded-full backdrop-blur-xl">
              <span className="text-amber-300 text-lg font-bold tracking-[0.3em] uppercase">
                ★ AKINAVIC LUXURY HOTEL ★
              </span>
            </div>
          </motion.div>

          {/* Spectacular Main Title */}
          <motion.div className="space-y-8">
            <motion.h1 
              className="text-7xl md:text-9xl lg:text-[12rem] font-black text-white leading-none tracking-tight"
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
            >
              BEYOND
            </motion.h1>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
            >
              <motion.div
                className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto"
                initial={{ width: 0 }}
                animate={{ width: '400px' }}
                transition={{ delay: 1.5, duration: 1.2 }}
              />
              <motion.div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-amber-400 rounded-full"
                animate={{ 
                  boxShadow: [
                    '0 0 20px rgba(245,158,11,0.8)',
                    '0 0 40px rgba(245,158,11,1)',
                    '0 0 20px rgba(245,158,11,0.8)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            
            <motion.h2
              className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent"
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.8, duration: 1.5, ease: "easeOut" }}
            >
              EXCELLENCE
            </motion.h2>
          </motion.div>

          {/* Elegant Description */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1.2 }}
          >
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
              Experience the pinnacle of hospitality where every detail is crafted to perfection.
            </p>
            <p className="text-lg text-amber-300 font-medium tracking-wide">
              Your extraordinary journey begins here.
            </p>
          </motion.div>

          {/* User Selection Modal */}
          <motion.div 
            className="flex flex-col gap-8 justify-center pt-12"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.2, duration: 1.2 }}
          >
            <div className="text-center mb-6">
              <p className="text-white text-lg mb-4">How would you like to continue?</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button 
                onClick={() => {
                  localStorage.setItem('userType', 'guest')
                  trackUserActivity('guest_entry', { timestamp: new Date().toISOString() })
                  navigate('/home')
                  setTimeout(() => window.scrollTo(0, 0), 100)
                }}
                className="px-12 py-4 border-2 border-amber-400 text-white font-bold rounded-full text-lg backdrop-blur-md hover:bg-amber-400/20 transition-all duration-500"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: 'rgba(245,158,11,1)',
                  boxShadow: '0 0 40px rgba(245,158,11,0.4)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                Continue as Guest
              </motion.button>
              
              <motion.button 
                onClick={() => {
                  navigate('/login')
                  setTimeout(() => window.scrollTo(0, 0), 100)
                }}
                className="group relative px-12 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-full text-lg overflow-hidden shadow-2xl"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 25px 50px rgba(245,158,11,0.5)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  Sign In / Sign Up
                  <motion.span
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-xl"
                  >
                    ✦
                  </motion.span>
                </span>
              </motion.button>
            </div>
          </motion.div>


        </div>
      </section>

      {/* Testimonials Section */}
      <motion.section 
        className="relative z-10 py-24 px-4 bg-gradient-to-b from-black/80 to-slate-900/90 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3 
            className="text-4xl md:text-5xl font-bold text-white mb-16"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            What Our Guests Say
          </motion.h3>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              className="space-y-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
            >
              <blockquote className="text-2xl md:text-3xl text-gray-200 italic leading-relaxed">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <div className="space-y-2">
                <p className="text-amber-400 font-bold text-xl">
                  {testimonials[currentTestimonial].author}
                </p>
                <p className="text-gray-400">
                  {testimonials[currentTestimonial].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-amber-400' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Luxury Stats Section */}
      <motion.section 
        className="relative z-10 py-24 px-4 bg-gradient-to-b from-slate-900/90 to-black"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h3 
            className="text-4xl md:text-5xl font-bold text-center text-white mb-20"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Excellence in Numbers
          </motion.h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { number: '500+', label: 'Luxury Suites', icon: '🏛️', desc: 'Exquisite Accommodations' },
              { number: '50+', label: 'Countries Served', icon: '🌍', desc: 'Global Presence' },
              { number: '25+', label: 'Years Excellence', icon: '👑', desc: 'Legacy of Luxury' },
              { number: '98%', label: 'Guest Satisfaction', icon: '⭐', desc: 'Exceptional Service' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="space-y-4"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                <div className="text-6xl mb-4">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-bold text-amber-400">{stat.number}</div>
                <div className="text-xl text-white font-semibold">{stat.label}</div>
                <div className="text-gray-400">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Welcome