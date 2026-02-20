import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

function GalleryPage() {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const galleryImages = [
    { id: 1, category: 'rooms', title: 'Presidential Suite', image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&h=600&fit=crop' },
    { id: 2, category: 'rooms', title: 'Deluxe Ocean View', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&h=600&fit=crop' },
    { id: 3, category: 'facilities', title: 'Infinity Pool', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop' },
    { id: 4, category: 'dining', title: 'Rooftop Restaurant', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop' },
    { id: 5, category: 'spa', title: 'Luxury Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop' },
    { id: 6, category: 'exterior', title: 'Hotel Facade', image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop' },
    { id: 7, category: 'rooms', title: 'Honeymoon Suite', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop' },
    { id: 8, category: 'facilities', title: 'Fitness Center', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop' },
    { id: 9, category: 'dining', title: 'Fine Dining', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop' },
    { id: 10, category: 'exterior', title: 'Beach Access', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop' },
    { id: 11, category: 'facilities', title: 'Lobby Lounge', image: 'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800&h=600&fit=crop' },
    { id: 12, category: 'spa', title: 'Treatment Room', image: 'https://media.istockphoto.com/id/2208547132/photo/smiling-pediatrician-examining-a-cheerful-young-girl-during-a-checkup.webp?a=1&b=1&s=612x612&w=0&k=20&c=3LKnNeBa8aYyjUxLAkQuscqtogFksPcD4xd0kt1Ey50=' }
  ]

  const categories = [
    { id: 'all', label: 'All Photos', icon: '🏨' },
    { id: 'rooms', label: 'Rooms & Suites', icon: '🛏️' },
    { id: 'facilities', label: 'Facilities', icon: '🏊' },
    { id: 'dining', label: 'Dining', icon: '🍽️' },
    { id: 'spa', label: 'Spa & Wellness', icon: '💆' },
    { id: 'exterior', label: 'Exterior', icon: '🌅' }
  ]

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'} transition-colors duration-300`}>
      {/* Navigation Header */}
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
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Home
              </button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Rooms
              </button>
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Contact
              </button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Admin Panel
              </button>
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
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Home
              </button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Rooms
              </button>
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Contact
              </button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-white hover:text-amber-400 transition-colors duration-300 font-semibold text-center">
                Admin Panel
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-4xl md:text-6xl font-black mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
          >
            Photo Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`text-lg md:text-xl mb-12 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Discover the beauty and luxury of AKINAVIC Hotel
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-3 md:px-6 py-2 md:py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? (isDark ? 'bg-amber-400 text-slate-900' : 'bg-blue-600 text-white')
                    : (isDark ? 'bg-slate-800 text-gray-300 hover:bg-slate-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200')
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                <span className="hidden sm:inline">{category.label}</span>
                <span className="sm:hidden">{category.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className={`relative overflow-hidden rounded-xl shadow-lg ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
                    <img
                      src={image.image}
                      alt={image.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="text-white font-bold text-lg">{image.title}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-white text-xl font-bold">{selectedImage.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default GalleryPage