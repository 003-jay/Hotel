import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { requireLogin } from './utils/authGuard'

const ContactPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    // Check if user is logged in for contact
    if (!requireLogin(navigate, 'contact us')) {
      return
    }
    
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark, navigate])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Create message object
    const message = {
      ...formData,
      customerName: formData.name,
      id: `MSG${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      status: 'pending',
      type: 'contact_form',
      replies: []
    }
    
    // Save to localStorage
    const existingMessages = JSON.parse(localStorage.getItem('hotelMessages') || '[]')
    existingMessages.push(message)
    localStorage.setItem('hotelMessages', JSON.stringify(existingMessages))
    
    // Create admin notification
    const notification = {
      id: `NOTIF${Date.now()}`,
      type: 'new_message',
      title: 'New Contact Form Submission',
      message: `${formData.name} sent a message: "${formData.subject}"`,
      timestamp: new Date().toISOString(),
      read: false,
      messageId: message.id
    }
    
    const existingNotifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]')
    existingNotifications.push(notification)
    localStorage.setItem('adminNotifications', JSON.stringify(existingNotifications))
    
    alert('✅ Thank you for your inquiry! We will contact you within 24 hours.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      inquiryType: 'general'
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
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
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Home
              </button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Rooms
              </button>
              <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Gallery
              </button>
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                Contact
              </button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-gray-900'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                Admin Panel
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Header */}
      <motion.div 
        className="relative h-96 bg-cover bg-center mt-20" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=400&fit=crop)' }}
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
              Contact Us
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-200"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              We're here to make your luxury experience perfect
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: '📞',
                title: 'Phone',
                details: ['+1 (555) 123-LUXURY', '+1 (555) 123-CONCIERGE'],
                subtitle: '24/7 Concierge Service'
              },
              {
                icon: '✉️',
                title: 'Email',
                details: ['reservations@akinavic.com', 'concierge@akinavic.com'],
                subtitle: 'Response within 2 hours'
              },
              {
                icon: '📍',
                title: 'Address',
                details: ['123 Luxury Avenue', 'Paradise City, PC 12345'],
                subtitle: 'Prime downtown location'
              }
            ].map((contact, index) => (
              <div key={index} className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl text-center`}>
                <div className="text-4xl mb-4">{contact.icon}</div>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{contact.title}</h3>
                <div className="space-y-1 mb-2">
                  {contact.details.map((detail, i) => (
                    <p key={i} className={isDark ? 'text-gray-300' : 'text-gray-600'}>{detail}</p>
                  ))}
                </div>
                <p className="text-amber-500 text-sm">{contact.subtitle}</p>
              </div>
            ))}
          </div>

          {/* Contact Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
              <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors`}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors`}
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors`}
                  />
                  <select
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} focus:border-amber-400 focus:outline-none transition-colors`}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="reservation">Reservation</option>
                    <option value="event">Event Planning</option>
                    <option value="spa">Spa Services</option>
                    <option value="dining">Dining</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors`}
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className={`w-full px-4 py-3 ${isDark ? 'bg-slate-700/50 border-amber-400/30' : 'bg-gray-50 border-blue-200/50'} border rounded-xl ${isDark ? 'text-white' : 'text-gray-900'} placeholder-gray-400 focus:border-amber-400 focus:outline-none transition-colors resize-none`}
                />
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Interactive Map Placeholder */}
              <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Our Location</h3>
                <div className="h-64 bg-gradient-to-br from-amber-100 to-orange-200 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-orange-600/20" />
                  <div className="text-center space-y-2 relative z-10">
                    <div className="text-4xl">🗺️</div>
                    <p className="text-gray-700 font-semibold">Interactive Map</p>
                    <p className="text-sm text-gray-600">Prime downtown location</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm`}>Located in the heart of Paradise City's luxury district</p>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm`}>5 minutes from airport • Walking distance to attractions</p>
                </div>
              </div>

              {/* Hours & Services */}
              <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
                <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Hours & Services</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Front Desk</span>
                    <span className="text-amber-500 font-semibold">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Concierge</span>
                    <span className="text-amber-500 font-semibold">24/7</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Spa</span>
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Dining</span>
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>6:00 AM - 12:00 AM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Room Service</span>
                    <span className="text-amber-500 font-semibold">24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage