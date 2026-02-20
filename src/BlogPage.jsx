import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import { useTheme } from './context/ThemeContext'

function BlogPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { isDark, colors } = useTheme()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Attractions Near AKINAVIC Hotel",
      excerpt: "Discover the best local attractions within walking distance of our luxury hotel.",
      content: "Located in the heart of Paradise City, AKINAVIC Hotel offers unparalleled access to the city's most iconic attractions...",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      date: "January 15, 2025",
      readTime: "5 min read",
      category: "Travel Guide"
    },
    {
      id: 2,
      title: "Best Time to Visit Paradise City",
      excerpt: "Plan your perfect getaway with our comprehensive seasonal guide.",
      content: "Paradise City offers year-round beauty, but each season brings unique experiences...",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop",
      date: "January 12, 2025",
      readTime: "4 min read",
      category: "Travel Tips"
    },
    {
      id: 3,
      title: "Why AKINAVIC is Perfect for Business Trips",
      excerpt: "Discover our premium business amenities and executive services.",
      content: "Modern business travelers need more than just a place to sleep...",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      date: "January 10, 2025",
      readTime: "6 min read",
      category: "Business Travel"
    },
    {
      id: 4,
      title: "Luxury Dining Experiences at AKINAVIC",
      excerpt: "Explore our world-class restaurants and culinary offerings.",
      content: "Our award-winning chefs create unforgettable dining experiences...",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
      date: "January 8, 2025",
      readTime: "3 min read",
      category: "Dining"
    },
    {
      id: 5,
      title: "Wedding Venues: Making Dreams Come True",
      excerpt: "Discover our stunning wedding venues and packages.",
      content: "Your special day deserves the perfect setting...",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop",
      date: "January 5, 2025",
      readTime: "7 min read",
      category: "Events"
    },
    {
      id: 6,
      title: "Spa & Wellness: Ultimate Relaxation Guide",
      excerpt: "Rejuvenate your mind and body with our premium spa services.",
      content: "Our world-class spa offers a sanctuary of tranquility...",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop",
      date: "January 3, 2025",
      readTime: "5 min read",
      category: "Wellness"
    }
  ]

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300" style={{ 
        backgroundColor: isDark ? `${colors.bg.primary}e6` : `${colors.bg.secondary}f2`,
        borderColor: isDark ? `${colors.primary}20` : `${colors.primary}30`
      }}>
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex justify-between items-center">
            <div onClick={() => navigate('/')} className="hover:opacity-80 transition-opacity duration-300 cursor-pointer">
              <div className="text-2xl sm:text-3xl font-black tracking-wider" style={{ color: colors.primary }}>
                <span className="relative">
                  AKINAVIC
                  <div className="absolute -top-1 -right-2 w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }}></div>
                </span>
              </div>
              <div className="text-xs font-bold tracking-widest uppercase text-center mt-1 rounded px-2 py-1" style={{ color: colors.text.primary, backgroundColor: `${colors.primary}20` }}>
                WHERE LUXURY MEETS EXCELLENCE
              </div>
            </div>
            <nav className="hidden lg:flex gap-6 items-center" style={{ color: colors.text.primary }}>
              <button onClick={() => navigate('/home')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Home</button>
              <button onClick={() => navigate('/rooms')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Rooms</button>
              <button onClick={() => navigate('/about')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>About</button>
              <button onClick={() => navigate('/blog')} className="font-semibold" style={{ color: colors.primary }}>Blog</button>
              <button onClick={() => navigate('/contact')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Contact</button>
              <button onClick={() => navigate('/admin')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.muted }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.muted}>Admin</button>
              <ThemeToggle />
            </nav>
            <div className="lg:hidden flex items-center gap-3">
              <ThemeToggle />
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-lg transition-colors" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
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
          {isMobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 flex flex-col gap-4 border-t pt-4" style={{ borderColor: `${colors.primary}20` }}>
              <button onClick={() => { navigate('/home'); setIsMobileMenuOpen(false) }} className="font-semibold text-center transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Home</button>
              <button onClick={() => { navigate('/rooms'); setIsMobileMenuOpen(false) }} className="font-semibold text-center transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Rooms</button>
              <button onClick={() => { navigate('/about'); setIsMobileMenuOpen(false) }} className="font-semibold text-center transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>About</button>
              <button onClick={() => { navigate('/blog'); setIsMobileMenuOpen(false) }} className="font-semibold text-center" style={{ color: colors.primary }}>Blog</button>
              <button onClick={() => { navigate('/contact'); setIsMobileMenuOpen(false) }} className="font-semibold text-center transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Contact</button>
              <button onClick={() => { navigate('/admin'); setIsMobileMenuOpen(false) }} className="font-semibold text-center transition-colors duration-300" style={{ color: colors.text.muted }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.muted}>Admin Dashboard</button>
            </nav>
          )}
        </div>
      </header>

      <div className="min-h-screen pt-24" style={{ backgroundColor: colors.bg.primary }}>
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 py-20 px-4"
        >
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4"
            style={{ color: colors.text.primary }}
          >
            Travel & Luxury Blog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: colors.text.muted }}
          >
            Discover travel tips, local attractions, and insider guides for the ultimate luxury experience
          </motion.p>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full mt-6"
          ></motion.div>
        </div>
      </motion.section>

      {/* Blog Posts Grid */}
      <section className="relative z-10 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                onClick={() => navigate(`/blog/${post.id}`)}
                className={`rounded-xl overflow-hidden border transition-all duration-300 hover:shadow-xl cursor-pointer group ${
                  isDark 
                    ? 'bg-slate-800/50 border-amber-400/20 hover:border-amber-400/50 hover:shadow-amber-500/20' 
                    : 'bg-white border-blue-200/50 hover:border-blue-400/50 hover:shadow-blue-500/20'
                }`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      isDark ? 'bg-amber-400 text-slate-900' : 'bg-blue-500 text-white'
                    }`}>
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{post.date}</span>
                    <span className={isDark ? 'text-amber-400' : 'text-blue-600'}>{post.readTime}</span>
                  </div>
                  
                  <h2 className={`text-xl font-bold mb-3 group-hover:text-amber-400 transition-colors ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {post.title}
                  </h2>
                  
                  <p className={`text-sm mb-4 line-clamp-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {post.excerpt}
                  </p>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/blog/${post.id}`)
                    }}
                    className={`text-sm font-semibold transition-colors ${
                      isDark ? 'text-amber-400 hover:text-amber-300' : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    Read More →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`relative z-10 py-20 px-4 ${
          isDark ? 'bg-gradient-to-r from-amber-600/20 to-orange-600/20' : 'bg-gradient-to-r from-blue-600/20 to-violet-600/20'
        } border-t border-amber-400/20`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-4xl md:text-5xl font-black mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Stay Updated
          </h2>
          <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Subscribe to our newsletter for travel tips, exclusive offers, and luxury insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className={`flex-1 px-4 py-3 rounded-lg border transition-colors ${
                isDark 
                  ? 'bg-slate-800 border-amber-400/30 text-white placeholder-gray-400' 
                  : 'bg-white border-blue-300 text-gray-900 placeholder-gray-500'
              } focus:outline-none focus:ring-2 focus:ring-amber-400`}
            />
            <button className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              isDark
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-lg hover:shadow-amber-500/30'
                : 'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:shadow-lg hover:shadow-blue-500/30'
            }`}>
              Subscribe
            </button>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className={`relative z-10 border-t border-amber-400/10 py-12 px-4 backdrop-blur-sm ${
        isDark ? 'bg-slate-950/80' : 'bg-gray-100/80'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`text-center md:text-left ${
              isDark ? 'text-gray-500' : 'text-gray-600'
            }`}>
              &copy; 2025 AKINAVIC Hotel. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <button onClick={() => navigate('/privacy')} className={`hover:text-amber-400 transition-colors ${
                isDark ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Privacy Policy
              </button>
              <button onClick={() => navigate('/terms')} className={`hover:text-amber-400 transition-colors ${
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

      <LiveChat />
      </div>
    </>
  )
}

export default BlogPage