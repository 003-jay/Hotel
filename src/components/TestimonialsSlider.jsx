import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { isDark } = useTheme()

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Business Executive",
      image: "https://plus.unsplash.com/premium_photo-1661440052048-48f37620b3ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2FyYWglMjBKb2huc29ufGVufDB8fDB8fHww",
      rating: 5,
      text: "Absolutely stunning hotel! The service was impeccable and the rooms were luxurious. Will definitely be returning for future business trips."
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Travel Blogger",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "One of the best hotel experiences I've had. The attention to detail and premium amenities exceeded all expectations. Highly recommended!"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Honeymoon Guest",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Our honeymoon suite was perfect! The romantic setup and ocean view made our stay unforgettable. Thank you for making our special moment magical."
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Family Vacation",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Great family-friendly hotel with excellent facilities. The kids loved the pool area and we enjoyed the spacious family suite. Perfect vacation!"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className={`py-20 px-4 ${
      isDark ? 'bg-gradient-to-br from-slate-900/50 to-slate-800/50' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'
    }`}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={`text-4xl md:text-5xl font-black mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          What Our Guests Say
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`text-lg mb-12 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Real experiences from our valued guests
        </motion.p>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className={`backdrop-blur-md rounded-2xl p-4 md:p-8 border ${
                isDark ? 'bg-slate-800/50 border-amber-400/20' : 'bg-white/80 border-blue-200/50 shadow-2xl'
              }`}
            >
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <svg key={i} className={`w-6 h-6 mx-1 ${
                    isDark ? 'text-amber-400' : 'text-blue-500'
                  }`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className={`text-lg md:text-xl mb-8 italic leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Guest Info */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className={`w-16 h-16 rounded-full object-cover border-2 ${
                    isDark ? 'border-amber-400' : 'border-blue-400'
                  }`}
                />
                <div className="text-center sm:text-left">
                  <h4 className={`font-bold text-lg ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>{testimonials[currentIndex].name}</h4>
                  <p className={`text-sm ${
                    isDark ? 'text-amber-400' : 'text-blue-600'
                  }`}>{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons - Hidden on mobile */}
          <button
            onClick={prevTestimonial}
            className={`hidden md:flex absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-colors ${
              isDark ? 'bg-amber-400/20 hover:bg-amber-400/40' : 'bg-blue-100 hover:bg-blue-200 shadow-lg'
            }`}
          >
            <svg className={`w-6 h-6 ${
              isDark ? 'text-amber-400' : 'text-blue-600'
            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextTestimonial}
            className={`hidden md:flex absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-colors ${
              isDark ? 'bg-amber-400/20 hover:bg-amber-400/40' : 'bg-blue-100 hover:bg-blue-200 shadow-lg'
            }`}
          >
            <svg className={`w-6 h-6 ${
              isDark ? 'text-amber-400' : 'text-blue-600'
            }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  isDark 
                    ? (index === currentIndex ? 'bg-amber-400' : 'bg-amber-400/30')
                    : (index === currentIndex ? 'bg-blue-500' : 'bg-blue-200')
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSlider