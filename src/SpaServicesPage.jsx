import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SpaServicesPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(true)

  const spaServices = {
    title: 'Luxury Spa & Wellness',
    icon: '🧖♀️',
    hero: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=600&fit=crop',
    description: 'Rejuvenate your mind, body, and soul in our award-winning spa sanctuary.',
    features: [
      { name: 'Signature Massages', price: 'From $200', desc: 'Therapeutic and relaxation treatments', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop' },
      { name: 'Facial Treatments', price: 'From $150', desc: 'Advanced skincare and anti-aging', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop' },
      { name: 'Body Treatments', price: 'From $180', desc: 'Detox, scrubs, and wraps', image: 'https://media.istockphoto.com/id/1405935241/photo/woman-at-a-spa-tackling-her-problematic-body-fat.webp?a=1&b=1&s=612x612&w=0&k=20&c=Elc4xbQlcBiOna5Jsv1coj9cdFyQhaZtXOH3CVz-uE4=' },
      { name: 'Couples Spa', price: 'From $400', desc: 'Romantic spa experiences for two', image: 'https://plus.unsplash.com/premium_photo-1661574718355-82659c0c74cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q291cGxlcyUyMFNwYXxlbnwwfHwwfHx8MA%3D%3D' },
      { name: 'Wellness Programs', price: 'From $300', desc: 'Multi-day wellness journeys', image: 'https://plus.unsplash.com/premium_photo-1663040120012-8cc6f263d0bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fFdlbGxuZXNzJTIwUHJvZ3JhbXN8ZW58MHx8MHx8fDA%3D' },
      { name: 'Private Spa Suites', price: 'From $500', desc: 'Exclusive spa experiences', image: 'https://media.istockphoto.com/id/637043760/photo/interior-of-modern-spas.webp?a=1&b=1&s=612x612&w=0&k=20&c=LQRKMMXbsVqLE7XwIg06spn9VwpGspw0QtDbnF6eR_4=' }
    ],
    amenities: [
      { name: 'Steam Room', image: 'https://images.unsplash.com/photo-1739869481946-c054e37a55b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U3RlYW0lMjBSb29tfGVufDB8fDB8fHww' },
      { name: 'Sauna', image: 'https://plus.unsplash.com/premium_photo-1683121182677-7ff0050c1ded?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFNhdW5hfGVufDB8fDB8fHww' },
      { name: 'Relaxation Lounge', image: 'https://images.unsplash.com/photo-1712129461388-8a817640c849?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UmVsYXhhdGlvbiUyMExvdW5nZXxlbnwwfHwwfHx8MA%3D%3D' },
      { name: 'Infinity Pool', image: 'https://plus.unsplash.com/premium_photo-1683147645244-e1ba01070f2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fEluZmluaXR5JTIwUG9vbHxlbnwwfHwwfHx8MA%3D%3D' },
      { name: 'Meditation Garden', image: 'https://plus.unsplash.com/premium_photo-1673141390222-2bd01b623bf3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWVkaXRhdGlvbiUyMEdhcmRlbnxlbnwwfHwwfHx8MA%3D%3D' },
      { name: 'Fitness Center', image: 'https://plus.unsplash.com/premium_photo-1661920538067-c48451160c72?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Rml0bmVzcyUyMENlbnRlcnxlbnwwfHwwfHx8MA%3D%3D' }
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
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${spaServices.hero})` }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <div className="text-6xl mb-4">{spaServices.icon}</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white">{spaServices.title}</h1>
            <p className="text-xl text-gray-200">{spaServices.description}</p>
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
          <h2 className={`text-4xl font-bold text-center ${isDark ? 'text-white' : 'text-gray-900'} mb-16`}>Our Spa Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {spaServices.features.map((feature, index) => (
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
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities */}
          <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Included Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {spaServices.amenities.map((amenity, index) => (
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

export default SpaServicesPage