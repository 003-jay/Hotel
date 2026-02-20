import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import TestimonialsSlider from './components/TestimonialsSlider'
import LiveChat from './components/LiveChat'
import AIReviewAnalyzer from './components/AIReviewAnalyzer'
import { requireLogin } from './utils/authGuard'

function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const navigate = useNavigate()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(() => {
    return localStorage.getItem('isUserLoggedIn') === 'true'
  })
  const [userName, setUserName] = useState(() => {
    const userData = localStorage.getItem('userData')
    if (userData) {
      const parsed = JSON.parse(userData)
      return parsed.firstName || ''
    }
    return ''
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const handleLogout = () => {
    localStorage.removeItem('isUserLoggedIn')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userData')
    setIsUserLoggedIn(false)
    setUserName('')
    alert('Logged out successfully!')
  }

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <>
      {/* Fixed Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b ${
        isDark ? 'border-amber-400/10 bg-slate-950/95' : 'border-blue-200/30 bg-white/95 shadow-lg'
      }`}>
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div onClick={() => { navigate('/'); window.scrollTo(0, 0); }} className="cursor-pointer hover:opacity-80 transition-opacity duration-300">
              <div className="text-2xl sm:text-3xl font-black tracking-wider text-amber-400">
                <span className="relative">
                  AKINAVIC
                  <div className="absolute -top-1 -right-2 w-2 h-2 bg-amber-400 rounded-full"></div>
                </span>
              </div>
              <div className={`text-xs font-bold tracking-widest uppercase text-center mt-1 bg-amber-400/20 px-2 py-1 rounded ${isDark ? 'text-white' : 'text-black'}`}>
                WHERE LUXURY MEETS EXCELLENCE
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className={`hidden lg:flex gap-6 items-center ${isDark ? 'text-white' : 'text-black'}`}>
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
                Home
              </button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Rooms
              </button>
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                About
              </button>
              <button onClick={() => {
                if (requireLogin(navigate, 'contact us')) {
                  navigate('/contact')
                  window.scrollTo(0, 0)
                }
              }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Contact
              </button>
              <button onClick={() => {
                if (requireLogin(navigate, 'access admin panel')) {
                  navigate('/admin')
                  window.scrollTo(0, 0)
                }
              }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Admin Panel
              </button>
              {isUserLoggedIn ? (
                <div className="flex items-center gap-4">
                  <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Welcome, {userName}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { navigate('/login'); window.scrollTo(0, 0); }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-semibold"
                >
                  Sign In
                </button>
              )}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 transition-colors"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 transition-colors"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-amber-400 p-2 rounded-lg hover:bg-amber-400/10 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-amber-400/20 pt-4">
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                Home
              </button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Rooms
              </button>
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                About
              </button>
              <button onClick={() => {
                if (requireLogin(navigate, 'contact us')) {
                  navigate('/contact')
                  window.scrollTo(0, 0)
                  setIsMobileMenuOpen(false)
                }
              }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Contact
              </button>
              <button onClick={() => {
                if (requireLogin(navigate, 'access admin panel')) {
                  navigate('/admin')
                  window.scrollTo(0, 0)
                  setIsMobileMenuOpen(false)
                }
              }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Admin Panel
              </button>
              {isUserLoggedIn ? (
                <div className="text-center space-y-2">
                  <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Welcome, {userName}
                  </div>
                  <button
                    onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { navigate('/login'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }}
                  className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all font-semibold"
                >
                  Sign In
                </button>
              )}
            </nav>
          )}
        </div>
      </header>

      <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'} transition-colors duration-300 pt-24`}>
        {/* Animated Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(217,119,6,0.15),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(234,88,12,0.15),transparent_50%)]"></div>
        </div>

        {/* Animated Background Blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow top-20 left-10"></div>
          <div className="absolute w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow right-10 bottom-20" style={{ animationDelay: '3s' }}></div>
        </div>

        {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <div className="w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop&q=80)' }}></div>
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-20 left-10 w-4 h-4 bg-amber-400 rounded-full opacity-60"
            animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-40 right-20 w-6 h-6 bg-orange-500 rounded-full opacity-40"
            animate={{ y: [0, 30, 0], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
          <motion.div 
            className="absolute bottom-40 left-20 w-3 h-3 bg-amber-300 rounded-full opacity-50"
            animate={{ y: [0, -15, 0], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 2 }}
          />
        </div>

        <div className="relative z-10 text-center space-y-8 max-w-5xl px-4 sm:px-0">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="mb-8"
          >
            {/* Premium Badge */}
            <motion.div 
              className="inline-block px-6 py-3 bg-gradient-to-r from-amber-400/20 to-orange-500/20 border border-amber-400/50 rounded-full backdrop-blur-md mb-6"
              animate={{ boxShadow: ['0 0 20px rgba(245,158,11,0.3)', '0 0 40px rgba(245,158,11,0.6)', '0 0 20px rgba(245,158,11,0.3)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-amber-300 text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                ⭐ 5-Star Luxury Hotel ⭐
              </span>
            </motion.div>

            {/* Main Title with 3D Effect */}
            <motion.div 
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-wider mb-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <span className="relative bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent drop-shadow-2xl">
                AKINAVIC
                <motion.div 
                  className="absolute -top-3 -right-6 w-6 h-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </span>
            </motion.div>

            {/* Animated Tagline */}
            <motion.p 
              className="text-lg font-bold tracking-[0.3em] uppercase text-amber-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              WHERE DREAMS BECOME REALITY
            </motion.p>
          </motion.div>

          {/* Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="space-y-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
              Experience
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Pure Luxury
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Immerse yourself in unparalleled elegance where every detail is crafted to perfection
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
              <button 
                onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }}
                className="group relative px-10 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-2xl text-lg overflow-hidden shadow-2xl transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Discover Suites
                  <span>
                    ✨
                  </span>
                </span>
              </button>
              
              <button 
                onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }}
                className="px-10 py-4 border-2 border-amber-400 text-white font-bold rounded-2xl text-lg backdrop-blur-md hover:bg-amber-400/20 transition-all duration-300"
              >
                Plan Your Stay
              </button>
            </div>
          </motion.div>


        </div>
      </section>

      {/* Room Highlights Section */}
      <section id="rooms" className={`relative z-10 py-32 px-4 ${
        isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'
      }`}>
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            className="text-center mb-20 px-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-amber-400/20 text-amber-400 text-sm font-bold tracking-widest uppercase rounded-full mb-4">
              ✨ Signature Collection ✨
            </span>
            <h2 className={`text-5xl sm:text-6xl md:text-7xl font-black mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Luxury
              <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Redefined
              </span>
            </h2>
            <p className={`text-lg md:text-xl max-w-3xl mx-auto leading-relaxed ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Discover our handpicked selection of premium accommodations, each designed to exceed your expectations
            </p>
            <motion.div 
              className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full mt-8"
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Presidential Suite',
                price: '$899/night',
                desc: 'Panoramic city views, private balcony, marble spa, premium service',
                image: 'https://plus.unsplash.com/premium_photo-1661884238187-1c274b3c3413?w=500&auto=format&fit=crop&q=60',
                features: ['Ocean View', 'Jacuzzi', 'Chef Kitchen']
              },
              {
                name: 'Deluxe Ocean View',
                price: '$699/night',
                desc: 'Stunning oceanfront with modern amenities and direct beach access',
                image: 'https://media.istockphoto.com/id/1015320418/photo/perspective-of-modern-building-with-terrace-and-swimming-pool-on-sea-view-background-idea-of.webp?a=1&b=1&s=612x612&w=0&k=20&c=6Lw07kkDkIV4plVUV2IHkZUMR7TlTPkio9AZIRKNHnI=',
                features: ['Beach Access', 'Balcony', 'Modern Decor']
              },
              {
                name: 'Executive Suite',
                price: '$599/night',
                desc: 'Spacious with city views, work area, and premium furnishings',
                image: 'https://plus.unsplash.com/premium_photo-1661962459469-27479898b31e?w=500&auto=format&fit=crop&q=60',
                features: ['City View', 'Work Area', 'Luxury Beds']
              },
              {
                name: 'Honeymoon Suite',
                price: '$799/night',
                desc: 'Romantic retreat with special touches and intimate ambiance',
                image: 'https://media.istockphoto.com/id/1201397488/photo/hotel-room-with-panoramic-view-of-the-mountains.webp?a=1&b=1&s=612x612&w=0&k=20&c=5gqdjpvB-ZKZXY2RGLhyebboTFp16OQV2B6hrUBTL3A=',
                features: ['Romantic Setup', 'Spa Bath', 'Wine Service']
              },
            ].map((room, idx) => (
              <motion.div 
                key={idx} 
                className="group relative rounded-3xl overflow-hidden border border-amber-400/20 hover:border-amber-400/60 transition-all duration-700 cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}

              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 px-3 py-2 bg-amber-400 text-black font-bold rounded-full text-sm">
                    {room.price}
                  </div>
                  
                  {/* Luxury Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-md text-amber-400 text-xs font-bold rounded-full border border-amber-400/50">
                    ⭐ LUXURY
                  </div>
                </div>

                <div className={`p-6 backdrop-blur-md ${
                  isDark ? 'bg-gradient-to-br from-slate-900/95 to-slate-800/95' : 'bg-gradient-to-br from-white/95 to-blue-50/95 border-t border-blue-100'
                }`}>
                  <h3 className={`text-xl font-black mb-3 transition-colors ${
                    isDark ? 'text-white group-hover:text-amber-300' : 'text-gray-900 group-hover:text-blue-600'
                  }`}>
                    {room.name}
                  </h3>
                  <p className={`transition-colors mb-4 text-sm leading-relaxed ${
                    isDark ? 'text-gray-300 group-hover:text-gray-200' : 'text-gray-600 group-hover:text-gray-700'
                  }`}>
                    {room.desc}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {room.features.map((feature, i) => (
                      <span key={i} className={`text-xs px-3 py-1 rounded-full border ${
                        isDark ? 'bg-amber-400/20 text-amber-300 border-amber-400/30' : 'bg-blue-100 text-blue-700 border-blue-200'
                      }`}>
                        {feature}
                      </span>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }}
                    className={`w-full py-3 font-bold rounded-xl transition-all duration-300 text-sm ${
                      isDark ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black' : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700'
                    }`}
                  >
                    Explore & Reserve
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Features Section */}
      <motion.section 
        id="features" 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 py-32 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`text-5xl md:text-6xl font-black mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              World-Class Amenities
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full"
            ></motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: '📶', name: 'Free WiFi', desc: 'High-speed internet' },
              { icon: '🏊', name: 'Swimming Pool', desc: 'Olympic-sized pool' },
              { icon: '🍷', name: 'Premium Bar', desc: 'Craft cocktails' },
              { icon: '🍽️', name: 'Restaurant', desc: 'Fine dining' },
              { icon: '💪', name: 'Fitness Center', desc: 'Modern gym' },
            ].map((feature, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + idx * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`text-center p-6 rounded-xl border transition-all duration-300 group cursor-pointer ${
                  isDark ? 'border-amber-400/20 hover:border-amber-400/50 bg-slate-800/30 hover:bg-slate-800/50' : 'border-blue-200/50 hover:border-blue-300 bg-white/80 hover:bg-white shadow-lg hover:shadow-xl'
                }`}
              >
                <motion.div 
                  whileHover={{ scale: 1.25, rotate: 5 }}
                  className="text-5xl mb-3 transition-transform duration-300"
                >
                  {feature.icon}
                </motion.div>
                <h3 className={`text-lg font-bold transition-colors ${
                  isDark ? 'text-white group-hover:text-amber-500' : 'text-gray-900 group-hover:text-blue-600'
                }`}>
                  {feature.name}
                </h3>
                <p className={`text-sm mt-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className={`relative z-10 py-20 px-4 ${
          isDark ? 'bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10' : 'bg-gradient-to-r from-blue-100/50 via-violet-100/50 to-indigo-100/50'
        }`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '500+', label: 'Luxury Suites', icon: '🏨' },
              { number: '50+', label: 'Countries', icon: '🌍' },
              { number: '25+', label: 'Years Excellence', icon: '⭐' },
              { number: '99.8%', label: 'Satisfaction', icon: '💎' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="group"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}

              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {stat.icon}
                </div>
                <motion.div 
                  className={`text-4xl md:text-5xl font-black mb-2 ${
                    isDark ? 'text-amber-400' : 'text-blue-600'
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: idx * 0.2 + 0.5, duration: 0.5, type: "spring" }}
                >
                  {stat.number}
                </motion.div>
                <p className={`text-sm font-semibold uppercase tracking-wider ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* AI Review Analysis */}
      <section className="relative z-10 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <AIReviewAnalyzer showSummaryOnly={true} />
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSlider />

      {/* Footer */}
      <footer className={`relative z-10 border-t py-16 px-4 backdrop-blur-sm ${
        isDark ? 'border-amber-400/10 bg-slate-950/80' : 'border-blue-200/30 bg-gradient-to-br from-white/90 to-blue-50/90'
      }`}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="text-2xl font-black tracking-wider bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-2">
              <span className="relative">
                AKINAVIC
                <div className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full opacity-80"></div>
              </span>
            </div>
            <p className="text-xs font-medium tracking-widest uppercase text-amber-400 mb-4">
              WHERE LUXURY MEETS EXCELLENCE
            </p>
            <p className={isDark ? 'text-gray-500' : 'text-gray-600'}>
              Experience the Extraordinary
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-xs text-center md:text-left ${
              isDark ? 'text-gray-600' : 'text-gray-500'
            }`}>
              &copy; 2025 AKINAVIC Hotel. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-xs">
              <button onClick={() => { navigate('/privacy'); window.scrollTo(0, 0); }} className={`hover:text-amber-400 transition-colors ${
                isDark ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Privacy Policy
              </button>
              <button onClick={() => { navigate('/terms'); window.scrollTo(0, 0); }} className={`hover:text-amber-400 transition-colors ${
                isDark ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Terms & Conditions
              </button>
              <span className="text-green-500 flex items-center gap-1">
                🔒 SSL Secured
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Live Chat */}
      <LiveChat />

      <style>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -60px) scale(1.1); }
          66% { transform: translate(-40px, 30px) scale(0.9); }
        }

        .animate-blob-slow {
          animation: blob-slow 8s ease-in-out infinite;
        }
      `}</style>
      </div>
    </>
  )
}

export default HomePage