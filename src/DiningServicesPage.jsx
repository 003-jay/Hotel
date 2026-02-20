import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DiningServicesPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(true)

  const diningServices = {
    title: 'Fine Dining Experiences',
    icon: '🍽️',
    hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=600&fit=crop',
    description: 'Savor culinary masterpieces crafted by our Michelin-starred chefs.',
    features: [
      { name: 'Signature Restaurant', price: 'Prix Fixe $120', desc: 'Contemporary fine dining experience', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop' },
      { name: 'Rooftop Bar', price: 'Cocktails from $18', desc: 'Panoramic city views and craft cocktails', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?w=400&h=300&fit=crop' },
      { name: 'Private Dining', price: 'From $200/person', desc: 'Exclusive chef\'s table experiences', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop' },
      { name: 'Wine Cellar Tours', price: '$75/person', desc: 'Curated wine tastings and pairings', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop' },
      { name: 'Cooking Classes', price: '$150/person', desc: 'Learn from our executive chefs', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop' },
      { name: 'Room Service', price: '24/7 Available', desc: 'Gourmet dining in your suite', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop' }
    ],
    amenities: [
      { name: 'Michelin Star Chef', image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300&h=200&fit=crop' },
      { name: 'Wine Sommelier', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300&h=200&fit=crop' },
      { name: 'Private Dining Rooms', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop' },
      { name: 'Outdoor Terrace', image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?w=300&h=200&fit=crop' },
      { name: 'Chef\'s Table', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop' },
      { name: 'Cocktail Lounge', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&h=200&fit=crop' }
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
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${diningServices.hero})` }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">{diningServices.icon}</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white">{diningServices.title}</h1>
            <p className="text-xl text-gray-200">{diningServices.description}</p>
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
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Dining Experiences</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {diningServices.features.map((feature, index) => (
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
                    Reserve Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities */}
          <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Dining Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {diningServices.amenities.map((amenity, index) => (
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

export default DiningServicesPage