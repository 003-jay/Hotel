import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import { useTheme } from './context/ThemeContext'

function PrivacyPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { isDark, colors } = useTheme()

  useEffect(() => {
    window.scrollTo(0, 0)
    setIsVisible(true)
  }, [])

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
              <button onClick={() => navigate('/blog')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Blog</button>
              <button onClick={() => navigate('/contact')} className="font-semibold transition-colors duration-300" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Contact</button>
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>

      <div className="min-h-screen pt-24" style={{ backgroundColor: colors.bg.primary }}>
        {/* Content */}
        <div className="relative z-10 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 transition-colors"
            style={{ color: colors.primary }}
          >
            ← Back
          </button>
          <h1 className="text-4xl md:text-5xl font-black mb-8" style={{ color: colors.text.primary }}>
            Privacy Policy
          </h1>
          
          <div className="prose prose-lg max-w-none" style={{ color: colors.text.primary }}>
            <p className="text-sm mb-8">Last updated: January 15, 2025</p>

            <h2>Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you create an account, make a reservation, or contact us for support.</p>
            
            <h3>Personal Information</h3>
            <ul>
              <li>Name, email address, phone number</li>
              <li>Billing and payment information</li>
              <li>Reservation details and preferences</li>
              <li>Communication history with our staff</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <ul>
              <li>Device information and IP address</li>
              <li>Browser type and operating system</li>
              <li>Pages visited and time spent on our website</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>Process and manage your reservations</li>
              <li>Provide customer service and support</li>
              <li>Send booking confirmations and updates</li>
              <li>Improve our services and website functionality</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Information Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
            <ul>
              <li>With your explicit consent</li>
              <li>To comply with legal requirements</li>
              <li>With trusted service providers who assist in our operations</li>
              <li>To protect our rights and property</li>
            </ul>

            <h2>Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes:</p>
            <ul>
              <li>SSL encryption for all data transmission</li>
              <li>Secure payment processing systems</li>
              <li>Regular security audits and updates</li>
              <li>Limited access to personal information</li>
            </ul>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability</li>
            </ul>

            <h2>Cookies Policy</h2>
            <p>We use cookies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie settings through your browser preferences.</p>

            <h2>Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us:</p>
            <ul>
              <li>Email: privacy@akinavic.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Luxury Ave, Paradise City</li>
            </ul>
          </div>
        </div>
      </div>

      <LiveChat />
      </div>
    </>
  )
}

export default PrivacyPage