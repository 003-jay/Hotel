import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ConciergeServicesPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(true)

  const conciergeServices = {
    title: 'Concierge Services',
    icon: '🎩',
    hero: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=600&fit=crop',
    description: 'Our dedicated concierge team ensures every detail of your stay is perfect.',
    features: [
      { name: 'Personal Shopping', price: 'Complimentary', desc: 'Luxury shopping assistance and delivery', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop' },
      { name: 'Transportation', price: 'From $50', desc: 'Luxury car service and airport transfers', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop' },
      { name: 'Entertainment', price: 'Varies', desc: 'Theater tickets and exclusive experiences', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop' },
      { name: 'Dining Reservations', price: 'Complimentary', desc: 'Access to the city\'s finest restaurants', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop' },
      { name: 'Tour Planning', price: 'From $100', desc: 'Customized city and cultural tours', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop' },
      { name: 'Special Requests', price: 'Custom', desc: 'Anything you can imagine, we can arrange', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop' }
    ],
    amenities: [
      { name: '24/7 Service', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop' },
      { name: 'Multilingual Staff', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop' },
      { name: 'Local Expertise', image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300&h=200&fit=crop' },
      { name: 'VIP Access', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop' },
      { name: 'Personal Assistant', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop' },
      { name: 'Emergency Support', image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=200&fit=crop' }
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
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${conciergeServices.hero})` }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">{conciergeServices.icon}</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white">{conciergeServices.title}</h1>
            <p className="text-xl text-gray-200">{conciergeServices.description}</p>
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
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Concierge Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {conciergeServices.features.map((feature, index) => (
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
                    Request Service
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities */}
          <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Concierge Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {conciergeServices.amenities.map((amenity, index) => (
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

export default ConciergeServicesPage