import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const AboutPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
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
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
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
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Contact
              </button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Admin Panel
              </button>
            </nav>
          )}
        </div>
      </header>

    <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'} transition-colors duration-300 pt-24`}>

      {/* Hero Section */}
      <motion.div 
        className="relative h-96 bg-cover bg-center" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=600&fit=crop)' }}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-white"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              About Akinavic
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-200"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              25 years of luxury hospitality excellence
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Story Section */}
      <motion.section 
        className="py-16 px-4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Our Story</h2>
              <div className={`space-y-4 text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                <p>Founded in 1999, Akinavic Luxury Hotel began as a vision to create an unparalleled hospitality experience that would redefine luxury accommodation.</p>
                <p>Over the past 25 years, we have evolved from a boutique hotel into a globally recognized luxury destination, consistently earning prestigious awards and accolades.</p>
                <p>Today, Akinavic stands as a testament to timeless elegance, where every detail is carefully curated to create memories that last a lifetime.</p>
              </div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fGhvdGVsfGVufDB8fDB8fHww" alt="Hotel History" className="rounded-2xl shadow-2xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center">
                <div className="text-center text-black">
                  <div className="text-2xl font-bold">25+</div>
                  <div className="text-sm">Years</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Values Section */}
      <section className={`py-16 px-4 ${isDark ? 'bg-slate-900/50' : 'bg-gradient-to-br from-blue-50/50 to-violet-50/50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '👑', title: 'Excellence', desc: 'We strive for perfection in every detail, ensuring each guest experience exceeds expectations.' },
              { icon: '🤝', title: 'Service', desc: 'Our team is dedicated to anticipating and fulfilling every guest need with genuine care.' },
              { icon: '🌿', title: 'Sustainability', desc: 'We are committed to environmental responsibility while maintaining luxury standards.' },
              { icon: '🎨', title: 'Innovation', desc: 'We continuously evolve to incorporate the latest in hospitality technology and design.' }
            ].map((value, index) => (
              <motion.div 
                key={index} 
                className={`p-6 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl text-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>{value.title}</h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm`}>{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Our Journey</h2>
          <div className="space-y-8">
            {[
              { year: '1999', event: 'Akinavic Hotel Founded', desc: 'Established with a vision of redefining luxury hospitality' },
              { year: '2005', event: 'First Forbes 5-Star Rating', desc: 'Recognized for exceptional service and amenities' },
              { year: '2010', event: 'Spa & Wellness Center', desc: 'Opened award-winning wellness facility' },
              { year: '2015', event: 'Michelin Star Restaurant', desc: 'Culinary excellence recognized globally' },
              { year: '2020', event: 'Sustainability Initiative', desc: 'Became carbon-neutral luxury hotel' },
              { year: '2024', event: 'Digital Innovation', desc: 'Leading hospitality technology integration' }
            ].map((milestone, index) => (
              <div key={index} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-20 text-center">
                  <div className="w-4 h-4 bg-amber-400 rounded-full mx-auto mb-2" />
                  <div className="text-amber-500 font-bold text-lg">{milestone.year}</div>
                </div>
                <div className={`flex-1 p-6 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-xl`}>
                  <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{milestone.event}</h3>
                  <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <motion.section 
        className={`py-16 px-4 ${isDark ? 'bg-slate-900/50' : 'bg-gradient-to-br from-blue-50/50 to-violet-50/50'}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Meet Our Team
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Alexander Kensington', role: 'General Manager', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face', bio: '20+ years in luxury hospitality management' },
              { name: 'Isabella Rodriguez', role: 'Executive Chef', image: 'https://images.unsplash.com/photo-1585358682246-23acb1561f6b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmVtYWxlJTIwY2hlZnxlbnwwfHwwfHx8MA%3D%3D', bio: 'Michelin-starred chef with international acclaim' },
              { name: 'Marcus Thompson', role: 'Spa Director', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face', bio: 'Wellness expert and certified therapist' },
              { name: 'Sophia Chen', role: 'Guest Relations Manager', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face', bio: 'Dedicated to creating exceptional guest experiences' }
            ].map((member, index) => (
              <motion.div 
                key={index} 
                className={`p-6 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl text-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.4, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>{member.name}</h3>
                <p className="text-amber-500 font-semibold mb-3">{member.role}</p>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm`}>{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Awards Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Recognition & Awards</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { award: 'Forbes 5-Star', years: '2005-2024', icon: '⭐' },
              { award: 'World Travel Awards', years: '2010-2024', icon: '🏆' },
              { award: 'Luxury Hotel of the Year', years: '2020-2023', icon: '👑' },
              { award: 'Green Key Certified', years: '2020-2024', icon: '🌿' },
              { award: 'Michelin Guide', years: '2015-2024', icon: '🍽️' },
              { award: 'Condé Nast Gold List', years: '2018-2024', icon: '🥇' },
              { award: 'TripAdvisor Travelers Choice', years: '2012-2024', icon: '🎖️' },
              { award: 'AAA Five Diamond', years: '2008-2024', icon: '💎' }
            ].map((award, index) => (
              <div key={index} className={`p-4 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-xl`}>
                <div className="text-3xl mb-2">{award.icon}</div>
                <h4 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'} text-sm mb-1`}>{award.award}</h4>
                <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-xs`}>{award.years}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Experience Our Legacy</h2>
          <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'} mb-8`}>Join us in creating the next chapter of luxury hospitality excellence</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }}
              className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-xl hover:shadow-lg transition-all duration-300"
            >
              Book Your Stay
            </button>
            <button
              onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }}
              className="px-8 py-4 border-2 border-amber-400 text-amber-400 font-bold rounded-xl hover:bg-amber-400/10 transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
      </div>
    </>
  )
}

export default AboutPage