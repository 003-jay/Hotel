import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const ServicesPage = () => {
  const navigate = useNavigate()
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved ? saved === 'dark' : false
  })

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState('spa')

  const services = {
    spa: {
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
    },
    dining: {
      title: 'Fine Dining Experiences',
      icon: '🍽️',
      hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=600&fit=crop',
      description: 'Savor culinary masterpieces crafted by our Michelin-starred chefs.',
      features: [
        { name: 'Signature Restaurant', price: 'Prix Fixe $120', desc: 'Contemporary fine dining experience', image:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UmVzdGF1cmFudHxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Rooftop Bar', price: 'Cocktails from $18', desc: 'Panoramic city views and craft cocktails', image:'https://plus.unsplash.com/premium_photo-1661369738490-8f39d7d75e4e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Um9vZnRvcCUyMEJhcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Private Dining', price: 'From $200/person', desc: 'Exclusive chef\'s table experiences', image: 'https://plus.unsplash.com/premium_photo-1661434796182-a411d8782d68?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UHJpdmF0ZSUyMERpbmluZ3xlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Wine Cellar Tours', price: '$75/person', desc: 'Curated wine tastings and pairings', image: 'https://images.unsplash.com/photo-1621618658133-5c496b2fe4b0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8V2luZSUyMENlbGxhciUyMFRvdXJzfGVufDB8fDB8fHww' },
        { name: 'Cooking Classes', price: '$150/person', desc: 'Learn from our executive chefs', image: 'https://plus.unsplash.com/premium_photo-1683707120237-48029af4d7ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q29va2luZyUyMENsYXNzZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Room Service', price: '24/7 Available', desc: 'Gourmet dining in your suite', image: 'https://images.unsplash.com/photo-1641924676093-42e61835bbe2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Um9vbSUyMFNlcnZpY2V8ZW58MHx8MHx8fDA%3D' }
      ],
      amenities: [
        { name: 'Michelin Star Chef', image: 'https://images.unsplash.com/photo-1732759959223-ed7294af5438?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWljaGVsaW4lMjBTdGFyJTIwQ2hlZnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Wine Sommelier', image: 'https://images.unsplash.com/photo-1559855604-cc35759820b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8V2luZSUyMFNvbW1lbGllcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Private Dining Rooms', image: 'https://images.unsplash.com/photo-1705591932166-d5f01adb2b53?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8UHJpdmF0ZSUyMERpbmluZyUyMFJvb21zfGVufDB8fDB8fHww' },
        { name: 'Outdoor Terrace', image: 'https://plus.unsplash.com/premium_photo-1661964475795-f0cb85767a88?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8T3V0ZG9vciUyMFRlcnJhY2V8ZW58MHx8MHx8fDA%3D' },
        { name: 'Chef\'s Table', image: 'https://images.unsplash.com/photo-1552326399-9109c86379ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Q2hlZiU1QydzJTIwVGFibGV8ZW58MHx8MHx8fDA%3D' },
        { name: 'Cocktail Lounge', image: 'https://images.unsplash.com/photo-1655776720413-fe4d8aa4dd0f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q29ja3RhaWwlMjBMb3VuZ2V8ZW58MHx8MHx8fDA%3D' }
      ]
    },
    events: {
      title: 'Events & Celebrations',
      icon: '🎉',
      hero: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=600&fit=crop',
      description: 'Create unforgettable moments with our world-class event planning services.',
      features: [
        { name: 'Wedding ', price: 'From $15,000', desc: 'Complete luxury wedding experiences', image: 'https://media.istockphoto.com/id/1933373571/photo/newlyweds-celebrating-with-their-guests-at-beach-wedding-ceremony.webp?a=1&b=1&s=612x612&w=0&k=20&c=heHfAIl83WFvffdtootCO_Ly1fkszKckuAWVs7IC5lQ=' },
        { name: 'Corporate Events', price: 'From $5,000', desc: 'Professional meetings and conferences', image: 'https://images.unsplash.com/photo-1561489396-888724a1543d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29ycG9yYXRlJTIwRXZlbnRzfGVufDB8fDB8fHww' },
        { name: 'Private Parties', price: 'From $3,000', desc: 'Intimate celebrations and gatherings', image: 'https://plus.unsplash.com/premium_photo-1667514668700-9be133c3dc20?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8UHJpdmF0ZSUyMFBhcnRpZXN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Gala Dinners', price: 'From $200/person', desc: 'Elegant formal dining events', image: 'https://images.unsplash.com/photo-1763231575952-98244918f99b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8R2FsYSUyMERpbm5lcnN8ZW58MHx8MHx8fDA%3D' },
        { name: 'Product Launches', price: 'Custom Quote', desc: 'Sophisticated brand experiences', image: 'https://images.unsplash.com/photo-1703218039342-779a2487f176?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UHJvZHVjdCUyMExhdW5jaGVzfGVufDB8fDB8fHww' },
        { name: 'Social Events', price: 'From $2,000', desc: 'Birthday parties and anniversaries', image: 'https://plus.unsplash.com/premium_photo-1661306437817-8ab34be91e0c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8U29jaWFsJTIwRXZlbnRzfGVufDB8fDB8fHww' }
      ],
      amenities: [
        { name: 'Grand Ballroom', image: 'https://plus.unsplash.com/premium_photo-1664530452329-42682d3a73a7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R3JhbmQlMjBCYWxscm9vbXxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Outdoor Pavilion', image: 'https://plus.unsplash.com/premium_photo-1663016419568-2b58a471415e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8T3V0ZG9vciUyMFBhdmlsaW9ufGVufDB8fDB8fHww' },
        { name: 'Meeting Rooms', image: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TWVldGluZyUyMFJvb21zfGVufDB8fDB8fHww' },
        { name: 'AV Equipment', image: 'https://media.istockphoto.com/id/2247011827/photo/technician-calibrating-professional-speakers-in-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=KLvvw5H3uGvwmIt-fHMQ6tg57uvJcOw7w9YZc1MgMWo=' },
        { name: 'Event Coordinator', image: 'https://images.unsplash.com/photo-1670420421505-804c23232098?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjd8fEV2ZW50JTIwQ29vcmRpbmF0b3J8ZW58MHx8MHx8fDA%3D' },
        { name: 'Catering Services', image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2F0ZXJpbmclMjBTZXJ2aWNlc3xlbnwwfHwwfHx8MA%3D%3D' }
      ]
    },
    concierge: {
      title: 'Concierge Services',
      icon: '🎩',
      hero: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=600&fit=crop',
      description: 'Our dedicated concierge team ensures every detail of your stay is perfect.',
      features: [
        { name: 'Personal Shopping', price: 'Complimentary', desc: 'Luxury shopping assistance and delivery', image: 'https://plus.unsplash.com/premium_photo-1661578500173-608987c20fc8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGVyc29uYWwlMjBTaG9wcGluZ3xlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Transportation', price: 'From $50', desc: 'Luxury car service and airport transfers', image: 'https://plus.unsplash.com/premium_photo-1661344257997-e628bf28ccb9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dWJlcnxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Entertainment', price: 'Varies', desc: 'Theater tickets and exclusive experiences', image: 'https://images.unsplash.com/photo-1496337589254-7e19d01cec44?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8RW50ZXJ0YWlubWVudHxlbnwwfHwwfHx8MA%3D%3D' },
        { name: 'Dining Reservations', price: 'Complimentary', desc: 'Access to the city\'s finest restaurants', image: 'https://plus.unsplash.com/premium_photo-1726743831011-e142f90ba717?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RGluaW5nJTIwUmVzZXJ2YXRpb25zfGVufDB8fDB8fHww' },
        { name: 'Tour Planning', price: 'From $100', desc: 'Customized city and cultural tours', image: 'https://plus.unsplash.com/premium_photo-1750307451042-70118921ff0b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Q3VzdG9taXplZCUyMGNpdHklMjBhbmQlMjBjdWx0dXJhbCUyMHRvdXJzfGVufDB8fDB8fHww' },
        { name: 'Special Requests', price: 'Custom', desc: 'Anything you can imagine, we can arrange', image: 'https://media.istockphoto.com/id/1308986719/photo/yellow-question-mark-on-a-background-of-black-signs-faq-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=2mvtd4fw6EfUBLXyehijPYCPQTjeuT81oSgGevattWM=' }
      ],
      amenities: [
        { name: '24/7 Service', image: 'https://media.istockphoto.com/id/2157773189/photo/customer-service-nonstop-service-concept-service-or-activity-will-operate-or-be-provided.webp?a=1&b=1&s=612x612&w=0&k=20&c=5q7wIXH0PFx1-0UKDhrEJB8jgzTBkqmueqKBFK2ZRR8=' },
        { name: 'Multilingual Staff', image: 'https://plus.unsplash.com/premium_photo-1681681082088-b798f325434f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TXVsdGlsaW5ndWFsJTIwU3RhZmZ8ZW58MHx8MHx8fDA%3D' },
        { name: 'Local Expertise', image: 'https://plus.unsplash.com/premium_photo-1682129900496-fe9d2285fcf3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fExvY2FsJTIwRXhwZXJ0aXNlfGVufDB8fDB8fHww' },
        { name: 'VIP Access', image: 'https://plus.unsplash.com/premium_photo-1729000859432-ea513184898b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VklQJTIwQWNjZXNzfGVufDB8fDB8fHww' },
        { name: 'Personal Assistant', image:'https://plus.unsplash.com/premium_photo-1661428817093-a4956722246c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8UGVyc29uYWwlMjBBc3Npc3RhbnR8ZW58MHx8MHx8fDA%3D' },
        { name: 'Emergency Support', image: 'https://images.unsplash.com/photo-1760386129483-9ccf2fbab8e6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEVtZXJnZW5jeSUyMFN1cHBvcnR8ZW58MHx8MHx8fDA%3D' }
      ]
    }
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
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                About
              </button>
              <button onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Contact
              </button>
              <button onClick={() => { navigate('/admin'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                Admin Panel
              </button>
              <button
                onClick={() => {
                  const newTheme = !isDark
                  setIsDark(newTheme)
                  localStorage.setItem('theme', newTheme ? 'dark' : 'light')
                }}
                className="p-2 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 transition-colors"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-3">
              <button
                onClick={() => {
                  const newTheme = !isDark
                  setIsDark(newTheme)
                  localStorage.setItem('theme', newTheme ? 'dark' : 'light')
                }}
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
              <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                Services
              </button>
              <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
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

      {/* Header */}
      <motion.div 
        className="relative h-96 bg-cover bg-center mt-20" 
        style={{ backgroundImage: `url(${services[activeService].hero})` }}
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
              Our Services
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-200"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Luxury experiences tailored to perfection
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Service Navigation */}
      <section className={`py-8 px-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(services).map(([key, service]) => (
              <button
                key={key}
                onClick={() => setActiveService(key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeService === key
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-black'
                    : `${isDark ? 'bg-slate-800/50 text-white hover:bg-amber-500/10' : 'bg-white text-gray-900 hover:bg-blue-50 border border-blue-200'}`
                }`}
              >
                <span className="mr-2">{service.icon}</span>
                {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Service Header */}
          <div className="text-center mb-16">
            <div className="text-6xl mb-4">{services[activeService].icon}</div>
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
              {services[activeService].title}
            </h2>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}>
              {services[activeService].description}
            </p>
          </div>

          {/* Service Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services[activeService].features.map((feature, index) => (
              <motion.div
                key={index}
                className={`overflow-hidden ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl hover:shadow-lg transition-all duration-300`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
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
                  <button 
                    onClick={() => {
                      if (activeService === 'spa') navigate('/spa-services');
                      else if (activeService === 'dining') navigate('/dining-services');
                      else if (activeService === 'events') navigate('/events-services');
                      else if (activeService === 'concierge') navigate('/concierge-services');
                      window.scrollTo(0, 0);
                    }}
                    className="w-full px-4 py-2 bg-amber-500/10 text-amber-500 rounded-lg hover:bg-amber-500/20 transition-colors text-sm font-medium"
                  >
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Amenities */}
          <div className={`p-8 ${isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white border-blue-200/50 shadow-lg'} border rounded-2xl`}>
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Included Amenities</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services[activeService].amenities.map((amenity, index) => (
                <div key={index} className={`overflow-hidden rounded-xl ${isDark ? 'bg-slate-700/50' : 'bg-gray-50'} hover:shadow-lg transition-all duration-300`}>
                  {typeof amenity === 'object' ? (
                    <>
                      <div className="h-32 overflow-hidden">
                        <img src={amenity.image} alt={amenity.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="p-4">
                        <span className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{amenity.name}</span>
                      </div>
                    </>
                  ) : (
                    <div className="p-4 flex items-center gap-3">
                      <div className="w-2 h-2 bg-amber-400 rounded-full" />
                      <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>{amenity}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Ready to Experience Luxury?</h3>
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
              Contact our concierge team to customize your perfect experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                Contact Concierge
              </button>
              <button
                onClick={() => navigate('/rooms')}
                className="px-8 py-4 border-2 border-amber-400 text-amber-400 font-bold rounded-xl hover:bg-amber-400/10 transition-all duration-300"
              >
                View Suites
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage