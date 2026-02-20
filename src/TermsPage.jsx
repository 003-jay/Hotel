import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import { useTheme } from './context/ThemeContext'

function TermsPage() {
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
            Terms & Conditions
          </h1>
          
          <div className="prose prose-lg max-w-none" style={{ color: colors.text.primary }}>
            <p className="text-sm mb-8">Last updated: January 15, 2025</p>

            <h2>Acceptance of Terms</h2>
            <p>By accessing and using AKINAVIC Hotel services, you accept and agree to be bound by the terms and provision of this agreement.</p>

            <h2>Reservations and Bookings</h2>
            <h3>Booking Policy</h3>
            <ul>
              <li>All reservations are subject to availability</li>
              <li>Rates are quoted per room, per night, unless otherwise specified</li>
              <li>Check-in time is 3:00 PM, check-out time is 11:00 AM</li>
              <li>Valid photo identification required at check-in</li>
            </ul>

            <h3>Payment Terms</h3>
            <ul>
              <li>Payment is required at the time of booking</li>
              <li>We accept major credit cards and bank transfers</li>
              <li>Additional charges may apply for incidentals</li>
              <li>All rates are subject to applicable taxes</li>
            </ul>

            <h2>Cancellation Policy</h2>
            <h3>Standard Cancellation</h3>
            <ul>
              <li>Free cancellation up to 48 hours before arrival</li>
              <li>Cancellations within 48 hours: 50% charge</li>
              <li>No-shows: full charge applies</li>
            </ul>

            <h3>Peak Season Policy</h3>
            <ul>
              <li>Holiday periods: 7-day cancellation notice required</li>
              <li>Special events: 14-day cancellation notice required</li>
              <li>Group bookings: custom cancellation terms apply</li>
            </ul>

            <h2>Guest Conduct</h2>
            <p>Guests are expected to:</p>
            <ul>
              <li>Respect other guests and hotel property</li>
              <li>Comply with hotel policies and local laws</li>
              <li>Not engage in disruptive or illegal activities</li>
              <li>Report any damages or incidents immediately</li>
            </ul>

            <h2>Hotel Liability</h2>
            <ul>
              <li>The hotel is not liable for personal belongings</li>
              <li>Use of hotel facilities is at guest's own risk</li>
              <li>Hotel liability is limited to the cost of accommodation</li>
              <li>Force majeure events may affect service availability</li>
            </ul>

            <h2>Privacy and Data Protection</h2>
            <p>Your privacy is important to us. Please review our Privacy Policy for information on how we collect, use, and protect your personal data.</p>

            <h2>Modifications to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on our website.</p>

            <h2>Governing Law</h2>
            <p>These terms are governed by the laws of Paradise City jurisdiction. Any disputes will be resolved through binding arbitration.</p>

            <h2>Contact Information</h2>
            <p>For questions about these Terms & Conditions:</p>
            <ul>
              <li>Email: legal@akinavic.com</li>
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

export default TermsPage