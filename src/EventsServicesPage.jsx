import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EventsServicesPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(true)

  const eventsServices = {
    title: 'Events & Celebrations',
    icon: '🎉',
    hero: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=600&fit=crop',
    description: 'Create unforgettable moments with our world-class event planning services.',
    features: [
      { name: 'Wedding Packages', price: 'From $15,000', desc: 'Complete luxury wedding experiences', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop' },
      { name: 'Corporate Events', price: 'From $5,000', desc: 'Professional meetings and conferences', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop' },
      { name: 'Private Parties', price: 'From $3,000', desc: 'Intimate celebrations and gatherings', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop' },
      { name: 'Gala Dinners', price: 'From $200/person', desc: 'Elegant formal dining events', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop' },
      { name: 'Product Launches', price: 'Custom Quote', desc: 'Sophisticated brand experiences', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop' },
      { name: 'Social Events', price: 'From $2,000', desc: 'Birthday parties and anniversaries', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop' }
    ],
    amenities: [
      { name: 'Grand Ballroom', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=300&h=200&fit=crop' },
      { name: 'Outdoor Pavilion', image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=300&h=200&fit=crop' },
      { name: 'Meeting Rooms', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=300&h=200&fit=crop' },
      { name: 'AV Equipment', image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=300&h=200&fit=crop' },
      { name: 'Event Coordinator', image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=200&fit=crop' },
      { name: 'Catering Services', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop' }
    ]
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'} transition-colors duration-300`}>
      {/* Back Button */}
      <div className="fixed top-24 left-4 z-40">
        <button
          onClick={() => navigate('/services')}
          className={`p-3 rounded-full ${isDark ? 'bg-slate-800/80 hover:bg-slate-700' : 'bg-white/80 hover:bg-white'} backdrop-blur-md border ${isDark ? 'border-amber-400/20' : 'border-blue-200'} transition-all duration-300`}
        >
          <svg className={`w-6 h-6 ${isDark ? 'text-amber-400' : 'text-blue-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${eventsServices.hero})` }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">{eventsServices.icon}</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white">{eventsServices.title}</h1>
            <p className="text-xl text-gray-200">{eventsServices.description}</p>
          </div>
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="fixed top-24 right-4 z-40">
        <button
          onClick={() => setIsDark(!isDark)}
          className={`p-3 rounded-full ${isDark ? 'bg-slate-800/80 hover:bg-slate-700' : 'bg-white/80 hover:bg-white'} backdrop-blur-md border ${isDark ? 'border-amber-400/20' : 'border-blue-200'} transition-all duration-300`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Service Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Event Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {eventsServices.features.map((feature, index) => (
              <div
                key={index}
                className={`overflow-hidden ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl hover:shadow-lg transition-all duration-300`}
              >
                <div className="h-48 overflow-hidden">
                  <img src={feature.image} alt={feature.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{feature.name}</h3>
                    <span className="text-amber-500 font-semibold text-sm">{feature.price}</span>
                  </div>
                  <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm mb-4`}>{feature.desc}</p>
                  <button className="w-full px-4 py-2 bg-amber-500/10 text-amber-500 rounded-lg hover:bg-amber-500/20 transition-colors text-sm font-medium">
                    Plan Event
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities */}
          <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Event Facilities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventsServices.amenities.map((amenity, index) => (
                <div key={index} className={`overflow-hidden rounded-xl ${isDark ? 'bg-slate-700/50' : 'bg-gray-50'} hover:shadow-lg transition-all duration-300`}>
                  <div className="h-32 overflow-hidden">
                    <img src={amenity.image} alt={amenity.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-4">
                    <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{amenity.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EventsServicesPage