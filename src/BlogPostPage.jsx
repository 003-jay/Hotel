import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import { useTheme } from './context/ThemeContext'

function BlogPostPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [readingProgress, setReadingProgress] = useState(0)
  const navigate = useNavigate()
  const { isDark, colors } = useTheme()
  const { id } = useParams()

  useEffect(() => {
    setIsVisible(true)
    window.scrollTo(0, 0)
    
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setReadingProgress(progress)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const blogPosts = {
    1: {
      title: "Top 10 Attractions Near AKINAVIC Hotel",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
      date: "January 15, 2025",
      readTime: "5 min read",
      category: "Travel Guide",
      content: `
        <p>Located in the heart of Paradise City, AKINAVIC Hotel offers unparalleled access to the city's most iconic attractions. Here are the top 10 must-visit destinations within walking distance of our luxury hotel:</p>
        
        <h3>1. Paradise Beach Promenade</h3>
        <p>Just 2 minutes from our hotel, this stunning waterfront walkway offers breathtaking ocean views, local vendors, and perfect sunset spots.</p>
        
        <h3>2. Crystal Marina</h3>
        <p>A world-class marina featuring luxury yachts, waterfront dining, and exclusive shopping boutiques.</p>
        
        <h3>3. Paradise City Art Museum</h3>
        <p>Home to contemporary and classical art collections, this museum showcases local and international artists.</p>
        
        <h3>4. Golden Gate Gardens</h3>
        <p>Lush botanical gardens perfect for morning walks, featuring exotic plants and peaceful meditation areas.</p>
        
        <h3>5. Heritage Quarter</h3>
        <p>Historic district with colonial architecture, charming cafes, and artisan workshops.</p>
        
        <h3>6. Skyline Observatory</h3>
        <p>Panoramic city views from the highest point, especially magical during sunset and sunrise.</p>
        
        <h3>7. Paradise Market Square</h3>
        <p>Vibrant local market with fresh produce, handmade crafts, and authentic street food.</p>
        
        <h3>8. Coral Reef Aquarium</h3>
        <p>Interactive marine life experience featuring local coral reefs and tropical fish species.</p>
        
        <h3>9. Paradise Cultural Center</h3>
        <p>Live performances, cultural events, and traditional music shows throughout the week.</p>
        
        <h3>10. Luxury Shopping District</h3>
        <p>High-end boutiques, designer stores, and exclusive brands just steps from our hotel.</p>
        
        <p>Our concierge team is available 24/7 to help you plan visits to these attractions and arrange transportation or guided tours.</p>
      `
    },
    2: {
      title: "Best Time to Visit Paradise City",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=400&fit=crop",
      date: "January 12, 2025",
      readTime: "4 min read",
      category: "Travel Tips",
      content: `
        <p>Paradise City offers year-round beauty, but each season brings unique experiences. Here's your comprehensive guide to planning the perfect getaway:</p>
        
        <h3>Spring (March - May)</h3>
        <p><strong>Weather:</strong> Mild temperatures (70-80°F), gentle breezes, minimal rainfall</p>
        <p><strong>Best for:</strong> Outdoor activities, garden tours, cultural festivals</p>
        <p><strong>Hotel Perks:</strong> Pool season begins, outdoor dining available</p>
        
        <h3>Summer (June - August)</h3>
        <p><strong>Weather:</strong> Warm and sunny (80-90°F), perfect beach weather</p>
        <p><strong>Best for:</strong> Beach activities, water sports, rooftop events</p>
        <p><strong>Hotel Perks:</strong> Full pool and spa services, extended dining hours</p>
        
        <h3>Fall (September - November)</h3>
        <p><strong>Weather:</strong> Comfortable temperatures (70-85°F), clear skies</p>
        <p><strong>Best for:</strong> Sightseeing, photography, wine tastings</p>
        <p><strong>Hotel Perks:</strong> Harvest season menus, special fall packages</p>
        
        <h3>Winter (December - February)</h3>
        <p><strong>Weather:</strong> Mild and pleasant (60-75°F), occasional light rain</p>
        <p><strong>Best for:</strong> Spa treatments, indoor attractions, cozy dining</p>
        <p><strong>Hotel Perks:</strong> Holiday decorations, special winter rates</p>
        
        <h3>Special Events Calendar</h3>
        <ul>
          <li><strong>March:</strong> Paradise Spring Festival</li>
          <li><strong>June:</strong> Summer Solstice Celebration</li>
          <li><strong>September:</strong> Harvest Moon Festival</li>
          <li><strong>December:</strong> Holiday Light Festival</li>
        </ul>
        
        <p>No matter when you visit, AKINAVIC Hotel ensures a luxurious and comfortable stay with climate-controlled rooms and year-round amenities.</p>
      `
    },
    3: {
      title: "Why AKINAVIC is Perfect for Business Trips",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop",
      date: "January 10, 2025",
      readTime: "6 min read",
      category: "Business Travel",
      content: `
        <p>Modern business travelers need more than just a place to sleep. AKINAVIC Hotel provides a comprehensive business ecosystem designed for productivity and success:</p>
        
        <h3>Executive Business Center</h3>
        <p>Our 24/7 business center features high-speed printing, scanning, video conferencing facilities, and private meeting pods for confidential calls.</p>
        
        <h3>Premium WiFi Infrastructure</h3>
        <p>Fiber-optic internet with guaranteed speeds up to 1GB, ensuring seamless video calls, file transfers, and cloud access throughout the hotel.</p>
        
        <h3>Flexible Meeting Spaces</h3>
        <ul>
          <li>10 fully equipped conference rooms (5-50 people)</li>
          <li>State-of-the-art AV equipment and technical support</li>
          <li>Catering services for breakfast meetings and lunch presentations</li>
          <li>Flexible booking with same-day availability</li>
        </ul>
        
        <h3>Executive Floor Privileges</h3>
        <p>Upgrade to our Executive Floor for exclusive access to:</p>
        <ul>
          <li>Private lounge with complimentary breakfast and evening cocktails</li>
          <li>Dedicated concierge service</li>
          <li>Express check-in/check-out</li>
          <li>Complimentary pressing service</li>
        </ul>
        
        <h3>In-Room Office Setup</h3>
        <p>Every room includes:</p>
        <ul>
          <li>Ergonomic work desk with proper lighting</li>
          <li>Multiple power outlets and USB charging stations</li>
          <li>55" smart TV for presentations</li>
          <li>Blackout curtains for video calls</li>
        </ul>
        
        <h3>Transportation & Location</h3>
        <p>Strategic location with:</p>
        <ul>
          <li>5 minutes to Financial District</li>
          <li>10 minutes to Convention Center</li>
          <li>15 minutes to International Airport</li>
          <li>Complimentary shuttle service to business districts</li>
        </ul>
        
        <h3>Wellness for Business Travelers</h3>
        <p>Maintain your routine with our 24/7 fitness center, express spa services, and healthy dining options designed for busy schedules.</p>
        
        <p>Book your business stay today and experience productivity redefined.</p>
      `
    },
    4: {
      title: "Luxury Dining Experiences at AKINAVIC",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=400&fit=crop",
      date: "January 8, 2025",
      readTime: "3 min read",
      category: "Dining",
      content: `
        <p>Our award-winning chefs create unforgettable dining experiences that celebrate both local flavors and international cuisine:</p>
        
        <h3>Signature Restaurant: "Amber"</h3>
        <p>Our flagship fine dining restaurant offers contemporary cuisine with ocean views. Chef Martinez's tasting menu changes seasonally, featuring locally sourced ingredients and innovative techniques.</p>
        <p><strong>Signature Dishes:</strong> Seared Paradise Fish, Truffle Risotto, Chocolate Lava Soufflé</p>
        
        <h3>Rooftop Bar: "Sky Lounge"</h3>
        <p>Panoramic city and ocean views complement our craft cocktail menu. Perfect for sunset drinks and late-night socializing.</p>
        <p><strong>Specialty Cocktails:</strong> Paradise Sunset, Golden Hour Martini, Tropical Storm</p>
        
        <h3>Casual Dining: "Garden Café"</h3>
        <p>All-day dining with fresh, healthy options. Perfect for business lunches, family meals, or quick bites.</p>
        <p><strong>Popular Items:</strong> Artisan Sandwiches, Fresh Salads, Gourmet Pizzas</p>
        
        <h3>In-Room Dining</h3>
        <p>24/7 room service featuring selections from all our restaurants, delivered with hotel silver service standards.</p>
        
        <h3>Private Dining</h3>
        <p>Exclusive chef's table experiences and private dining rooms for special occasions, business dinners, and celebrations.</p>
        
        <h3>Wine & Spirits</h3>
        <p>Curated collection of over 200 wines, premium spirits, and rare vintages. Our sommelier offers personalized wine pairings and tastings.</p>
        
        <p>Reservations recommended. Contact our dining concierge for special dietary accommodations and private events.</p>
      `
    },
    5: {
      title: "Wedding Venues: Making Dreams Come True",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=400&fit=crop",
      date: "January 5, 2025",
      readTime: "7 min read",
      category: "Events",
      content: `
        <p>Your special day deserves the perfect setting. AKINAVIC Hotel offers multiple stunning venues and comprehensive wedding services:</p>
        
        <h3>Oceanfront Terrace</h3>
        <p>Our most popular venue features panoramic ocean views, accommodating up to 150 guests for ceremonies and receptions.</p>
        <ul>
          <li>Natural lighting for photography</li>
          <li>Built-in sound system</li>
          <li>Bridal suite access</li>
          <li>Sunset ceremony timing</li>
        </ul>
        
        <h3>Grand Ballroom</h3>
        <p>Elegant indoor space for up to 200 guests, featuring crystal chandeliers, marble floors, and flexible layout options.</p>
        
        <h3>Garden Pavilion</h3>
        <p>Intimate outdoor setting surrounded by tropical gardens, perfect for smaller ceremonies (up to 80 guests).</p>
        
        <h3>Rooftop Sky Deck</h3>
        <p>Modern venue with city skyline views, ideal for contemporary couples seeking a unique backdrop.</p>
        
        <h3>Wedding Packages</h3>
        
        <h4>Essential Package</h4>
        <ul>
          <li>Venue rental (6 hours)</li>
          <li>Basic floral arrangements</li>
          <li>Standard menu options</li>
          <li>Wedding coordinator</li>
        </ul>
        
        <h4>Luxury Package</h4>
        <ul>
          <li>Premium venue access (8 hours)</li>
          <li>Custom floral design</li>
          <li>Gourmet menu with wine pairings</li>
          <li>Dedicated wedding planner</li>
          <li>Bridal suite for preparation</li>
          <li>Professional photography session</li>
        </ul>
        
        <h4>Platinum Package</h4>
        <ul>
          <li>Exclusive venue access (full day)</li>
          <li>Luxury floral and decor</li>
          <li>Chef's special menu</li>
          <li>Personal wedding concierge</li>
          <li>Spa services for bridal party</li>
          <li>Honeymoon suite included</li>
          <li>Professional videography</li>
        </ul>
        
        <h3>Additional Services</h3>
        <ul>
          <li>Custom menu creation</li>
          <li>Floral design and arrangements</li>
          <li>Entertainment coordination</li>
          <li>Transportation arrangements</li>
          <li>Guest accommodation packages</li>
          <li>Rehearsal dinner venues</li>
        </ul>
        
        <p>Our wedding specialists work with you from engagement to "I do" ensuring every detail is perfect. Schedule a venue tour today!</p>
      `
    },
    6: {
      title: "Spa & Wellness: Ultimate Relaxation Guide",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=400&fit=crop",
      date: "January 3, 2025",
      readTime: "5 min read",
      category: "Wellness",
      content: `
        <p>Our world-class spa offers a sanctuary of tranquility where ancient wellness traditions meet modern luxury:</p>
        
        <h3>Signature Treatments</h3>
        
        <h4>Paradise Stone Massage</h4>
        <p>Hot stone therapy using locally sourced volcanic stones, combined with aromatherapy oils for deep muscle relaxation.</p>
        
        <h4>Ocean Renewal Facial</h4>
        <p>Marine-based skincare treatment featuring seaweed extracts and mineral-rich products for skin rejuvenation.</p>
        
        <h4>Golden Hour Body Wrap</h4>
        <p>Detoxifying treatment using organic honey and tropical botanicals to nourish and hydrate the skin.</p>
        
        <h3>Wellness Facilities</h3>
        
        <h4>Thermal Suite</h4>
        <ul>
          <li>Steam room with eucalyptus infusion</li>
          <li>Dry sauna with chromotherapy</li>
          <li>Vitality pool with mineral salts</li>
          <li>Ice fountain for contrast therapy</li>
        </ul>
        
        <h4>Relaxation Areas</h4>
        <ul>
          <li>Meditation garden with water features</li>
          <li>Quiet lounges with herbal tea service</li>
          <li>Outdoor relaxation pods</li>
          <li>Infinity relaxation pool</li>
        </ul>
        
        <h3>Fitness & Movement</h3>
        
        <h4>State-of-the-Art Gym</h4>
        <ul>
          <li>Latest cardio and strength equipment</li>
          <li>Personal training sessions</li>
          <li>Group fitness classes</li>
          <li>Ocean view workout spaces</li>
        </ul>
        
        <h4>Wellness Classes</h4>
        <ul>
          <li>Sunrise yoga on the beach</li>
          <li>Aqua fitness in the pool</li>
          <li>Meditation and mindfulness sessions</li>
          <li>Tai Chi in the gardens</li>
        </ul>
        
        <h3>Spa Packages</h3>
        
        <h4>Half-Day Retreat</h4>
        <p>3-hour experience including massage, facial, and thermal suite access with healthy lunch.</p>
        
        <h4>Full-Day Sanctuary</h4>
        <p>6-hour wellness journey with multiple treatments, fitness class, and spa cuisine.</p>
        
        <h4>Weekend Wellness</h4>
        <p>2-day program combining spa treatments, fitness activities, and wellness consultations.</p>
        
        <h3>Spa Etiquette & Tips</h3>
        <ul>
          <li>Arrive 30 minutes early for check-in</li>
          <li>Hydrate well before and after treatments</li>
          <li>Communicate preferences to your therapist</li>
          <li>Enjoy the quiet zones for maximum relaxation</li>
        </ul>
        
        <p>Book your spa experience today and discover the perfect balance of relaxation and rejuvenation.</p>
      `
    }
  }

  const post = blogPosts[parseInt(id)]

  if (!post) {
    return <div>Post not found</div>
  }

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50">
        <div 
          className={`h-full transition-all duration-300 ${
            isDark ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-blue-500 to-violet-500'
          }`}
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Fixed Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 backdrop-blur-md border-b border-opacity-10 ${
        isDark ? 'bg-slate-950/95 border-amber-400' : 'bg-blue-800/95 border-blue-400'
      }`}>
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
          <div className="flex justify-between items-center">
            <div onClick={() => { navigate('/'); window.scrollTo(0, 0); }} className="hover:opacity-80 transition-opacity duration-300 cursor-pointer">
              <BrandLogo size="default" />
            </div>
            <nav className="hidden lg:flex gap-6 text-white items-center">
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">Home</button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">Rooms</button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">About</button>
              <button onClick={() => { navigate('/blog'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">Blog</button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">Contact</button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); }} className="text-amber-400/80 hover:text-amber-400 transition-colors duration-300 font-semibold">Admin</button>
              <ThemeToggle />
            </nav>
            <div className="lg:hidden flex items-center gap-3">
              <ThemeToggle />
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-amber-400 p-2 rounded-lg hover:bg-amber-400/10 transition-colors">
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
              <button onClick={() => { navigate('/home'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-white hover:text-amber-400 transition-colors duration-300 font-semibold text-center">Home</button>
              <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-white hover:text-amber-400 transition-colors duration-300 font-semibold text-center">Rooms</button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-white hover:text-amber-400 transition-colors duration-300 font-semibold text-center">About</button>
              <button onClick={() => { navigate('/blog'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">Blog</button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-white hover:text-amber-400 transition-colors duration-300 font-semibold text-center">Contact</button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 hover:text-amber-300 transition-colors duration-300 font-semibold text-center">Admin</button>
            </nav>
          )}
        </div>
      </header>

      <div className="min-h-screen pt-24" style={{ backgroundColor: colors.bg.primary }}>
        {/* Hero Section */}
        <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <button
              onClick={() => window.history.back()}
              className="mb-8 flex items-center gap-2 text-white/80 hover:text-amber-400 transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </button>
            
            <div className="mb-6">
              <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold tracking-wider uppercase ${
                isDark ? 'bg-amber-400 text-slate-900' : 'bg-blue-500 text-white'
              }`}>
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-medium">{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium text-amber-400">{post.readTime}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <article className="relative z-10">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`rounded-3xl p-8 md:p-12 shadow-2xl border ${
              isDark 
                ? 'bg-slate-900/95 backdrop-blur-md border-amber-400/20' 
                : 'bg-white/95 backdrop-blur-md border-blue-200/50'
            }`}
          >
            {/* Article Body */}
            <div className={`prose prose-lg lg:prose-xl max-w-none ${
              isDark ? 'prose-invert' : ''
            }`}>
              <div 
                dangerouslySetInnerHTML={{ __html: post.content }}
                className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed article-content`}
              />
            </div>

            {/* Article Footer */}
            <div className={`mt-12 pt-8 border-t ${
              isDark ? 'border-amber-400/20' : 'border-blue-200/50'
            }`}>
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                <button
                  onClick={() => window.history.back()}
                  className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center gap-3 ${
                    isDark
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-lg hover:shadow-amber-500/30 hover:scale-105'
                      : 'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  Back to All Articles
                </button>
                
                <div className="flex items-center gap-4">
                  <span className={`text-sm font-medium ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Share this article:
                  </span>
                  <div className="flex gap-3">
                    <button className={`p-2 rounded-full transition-colors ${
                      isDark ? 'bg-amber-400/20 text-amber-400 hover:bg-amber-400/30' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    }`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </button>
                    <button className={`p-2 rounded-full transition-colors ${
                      isDark ? 'bg-amber-400/20 text-amber-400 hover:bg-amber-400/30' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    }`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                      </svg>
                    </button>
                    <button className={`p-2 rounded-full transition-colors ${
                      isDark ? 'bg-amber-400/20 text-amber-400 hover:bg-amber-400/30' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    }`}>
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </article>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-4 rounded-full shadow-lg transition-all duration-300 z-30 ${
          isDark
            ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-amber-500/30'
            : 'bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:shadow-blue-500/30'
        } hover:scale-110`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      <LiveChat />
      
      <style>{`
        .article-content h3 {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 2rem 0 1rem 0;
          color: ${isDark ? '#f59e0b' : '#2563eb'};
        }
        
        .article-content h4 {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 1.5rem 0 0.75rem 0;
          color: ${isDark ? '#fbbf24' : '#3b82f6'};
        }
        
        .article-content p {
          margin: 1rem 0;
          line-height: 1.8;
        }
        
        .article-content ul {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }
        
        .article-content li {
          margin: 0.5rem 0;
          line-height: 1.6;
        }
        
        .article-content strong {
          color: ${isDark ? '#fbbf24' : '#1e40af'};
          font-weight: 600;
        }
      `}</style>
      </div>
    </>
  )
}

export default BlogPostPage