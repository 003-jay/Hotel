import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

function LiveChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! 👋 How are you doing today? What can I help you with?", 
      sender: 'agent', 
      time: new Date().toLocaleTimeString(),
      type: 'welcome'
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [guestProfile, setGuestProfile] = useState({
    name: '',
    preferences: [],
    visitCount: 0,
    lastVisit: null,
    favoriteRoom: null
  })
  const [currentWeather, setCurrentWeather] = useState(null)
  const [localEvents, setLocalEvents] = useState([])
  const [isListening, setIsListening] = useState(false)
  const [recommendationFlow, setRecommendationFlow] = useState({
    active: false,
    step: 0,
    data: {}
  })
  const [priceEstimatorFlow, setPriceEstimatorFlow] = useState({
    active: false,
    step: 0,
    data: {}
  })
  const [virtualTourActive, setVirtualTourActive] = useState(false)
  const [translationMode, setTranslationMode] = useState(false)
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const navigate = useNavigate()

  // Initialize AI features
  useEffect(() => {
    loadGuestProfile()
    loadWeatherData()
    loadLocalEvents()
    initializeVoiceRecognition()
  }, [])

  const loadGuestProfile = () => {
    const saved = localStorage.getItem('guestProfile')
    if (saved) {
      const profile = JSON.parse(saved)
      setGuestProfile(profile)
      if (profile.name) {
        setTimeout(() => {
          addMessage(`Welcome back, ${profile.name}! 🎉 I remember you stayed in our ${profile.favoriteRoom || 'Deluxe Suite'} last time. Ready for another amazing experience?`, 'agent')
        }, 2000)
      }
    }
  }

  const loadWeatherData = () => {
    // Simulate weather API
    const weather = {
      temp: Math.floor(Math.random() * 15) + 20,
      condition: ['Sunny', 'Partly Cloudy', 'Clear', 'Perfect'][Math.floor(Math.random() * 4)],
      humidity: Math.floor(Math.random() * 30) + 40,
      windSpeed: Math.floor(Math.random() * 10) + 5
    }
    setCurrentWeather(weather)
  }

  const loadLocalEvents = () => {
    const events = [
      { name: 'Jazz Festival Downtown', date: 'Tonight 8 PM', distance: '0.5 miles' },
      { name: 'Art Gallery Opening', date: 'Tomorrow 6 PM', distance: '0.3 miles' },
      { name: 'Food Truck Festival', date: 'This Weekend', distance: '1.2 miles' },
      { name: 'Sunset Yacht Tour', date: 'Daily 7 PM', distance: '0.8 miles' },
      { name: 'Rooftop Cinema', date: 'Friday 9 PM', distance: '0.4 miles' }
    ]
    setLocalEvents(events)
  }

  const initializeVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window) {
      window.recognition = new window.webkitSpeechRecognition()
      window.recognition.continuous = false
      window.recognition.interimResults = false
      window.recognition.lang = 'en-US'
      
      window.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInputMessage(transcript)
        setIsListening(false)
      }
      
      window.recognition.onerror = () => {
        setIsListening(false)
      }
    }
  }

  const addMessage = (text, sender, type = 'text', data = null) => {
    const newMessage = {
      id: Date.now(),
      text,
      sender,
      time: new Date().toLocaleTimeString(),
      type,
      data
    }
    setMessages(prev => [...prev, newMessage])
  }

  const simulateTyping = (callback) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, 1000 + Math.random() * 1000)
  }

  const handleRecommendationFlow = (userInput) => {
    const { step, data } = recommendationFlow
    
    switch (step) {
      case 0: // Budget
        const budget = userInput.toLowerCase()
        let budgetRange
        if (budget.includes('luxury') || budget.includes('high') || budget.includes('400')) {
          budgetRange = 'luxury'
        } else if (budget.includes('mid') || budget.includes('200')) {
          budgetRange = 'deluxe'
        } else {
          budgetRange = 'standard'
        }
        
        setRecommendationFlow(prev => ({
          ...prev,
          step: 1,
          data: { ...prev.data, budget: budgetRange }
        }))
        
        return {
          text: "Great! How many guests will be staying?",
          buttons: ['1 Guest', '2 Guests', '3-4 Guests', '5+ Guests']
        }
        
      case 1: // Guests
        let guests
        if (userInput.includes('1')) guests = 1
        else if (userInput.includes('2')) guests = 2
        else if (userInput.includes('3') || userInput.includes('4')) guests = 4
        else guests = 6
        
        setRecommendationFlow(prev => ({
          ...prev,
          step: 2,
          data: { ...prev.data, guests }
        }))
        
        return {
          text: "Perfect! What's the purpose of your stay?",
          buttons: ['Vacation', 'Business', 'Honeymoon', 'Family Trip']
        }
        
      case 2: // Purpose
        setRecommendationFlow(prev => ({
          ...prev,
          step: 3,
          data: { ...prev.data, purpose: userInput.toLowerCase() }
        }))
        
        return {
          text: "Excellent! What features are most important?",
          buttons: ['Ocean View', 'Balcony', 'Kitchen', 'Pool Access']
        }
        
      case 3: // Features
        const newData = { ...data, features: userInput.toLowerCase() }
        const recommendation = generateRecommendation(newData)
        
        setRecommendationFlow({ active: false, step: 0, data: {} })
        
        return {
          text: "🎉 Based on your preferences, here's my recommendation:",
          recommendation
        }
        
      default:
        return { text: "Let me help you start over. What's your budget range?" }
    }
  }

  const generateRecommendation = (data) => {
    const { budget, guests, purpose, features } = data
    
    let roomType, price, description
    
    if (budget === 'luxury' || purpose === 'honeymoon') {
      roomType = 'Presidential Suite'
      price = '$599/night'
      description = 'Luxurious suite with panoramic views, private balcony, and premium amenities'
    } else if (budget === 'deluxe' || guests > 2) {
      roomType = 'Deluxe Family Room'
      price = '$299/night'
      description = 'Spacious room perfect for families with modern amenities and city views'
    } else {
      roomType = 'Standard Deluxe Room'
      price = '$199/night'
      description = 'Comfortable and elegant room with all essential amenities'
    }
    
    return {
      roomType,
      price,
      description,
      features: features,
      availability: 'Available for your dates'
    }
  }

  const getBotResponse = (message) => {
    const lowerMessage = message.toLowerCase()
    
    // Voice commands
    if (lowerMessage.includes('voice') || lowerMessage.includes('speak') || lowerMessage.includes('listen')) {
      return {
        text: "🎤 Voice Features Available:\n\n• Say 'start listening' to use voice input\n• I can speak responses back to you\n• Voice booking assistance\n• Multilingual voice support\n\nTry saying: 'Hello, I need a room for tonight'",
        buttons: ['🎤 Start Voice Chat', '🔊 Enable Speech', 'Voice Demo']
      }
    }
    
    // Weather integration
    if (lowerMessage.includes('weather') || lowerMessage.includes('temperature') || lowerMessage.includes('forecast')) {
      return {
        text: `🌤️ **Current Weather in Paradise City:**\n\n🌡️ Temperature: ${currentWeather?.temp || 25}°C\n☀️ Condition: ${currentWeather?.condition || 'Sunny'}\n💧 Humidity: ${currentWeather?.humidity || 60}%\n💨 Wind: ${currentWeather?.windSpeed || 8} mph\n\n**Perfect weather for:**\n• Our rooftop pool (open until 10 PM)\n• Beach access (5 min walk)\n• Outdoor dining at our terrace\n\nWould you like me to book any outdoor activities?`,
        buttons: ['Book Pool Cabana', 'Beach Towel Service', 'Outdoor Dining', 'Weather Alerts']
      }
    }
    
    // Local events and attractions
    if (lowerMessage.includes('events') || lowerMessage.includes('attractions') || lowerMessage.includes('things to do') || lowerMessage.includes('activities')) {
      const eventsList = localEvents.slice(0, 3).map(event => 
        `🎭 **${event.name}**\n📅 ${event.date} | 📍 ${event.distance}`
      ).join('\n\n')
      
      return {
        text: `🎉 **Exciting Local Events:**\n\n${eventsList}\n\n🎯 **Hotel Activities:**\n• Live jazz in our lobby (8 PM daily)\n• Cooking classes with Chef Elena\n• Spa wellness sessions\n• Rooftop yoga at sunrise\n\nI can book tickets or make reservations!`,
        buttons: ['Book Event Tickets', 'Hotel Activities', 'Transportation', 'Create Itinerary']
      }
    }
    
    // Virtual tour feature
    if (lowerMessage.includes('tour') || lowerMessage.includes('virtual') || lowerMessage.includes('360') || lowerMessage.includes('see rooms')) {
      setVirtualTourActive(true)
      return {
        text: "🏨 **Virtual Hotel Tour Activated!**\n\n🎮 **Interactive Features:**\n• 360° room views\n• Walk through hotel facilities\n• Real-time availability overlay\n• Compare room layouts\n• Virtual concierge guide\n\n**Navigation:**\n🖱️ Click & drag to look around\n🔍 Click hotspots for details\n📱 Touch controls on mobile\n\nStarting tour in Presidential Suite...",
        type: 'virtual_tour',
        buttons: ['Start Tour', 'Room Comparison', 'Facility Tour', 'Exit Tour']
      }
    }
    
    // Translation services
    if (lowerMessage.includes('translate') || lowerMessage.includes('language') || lowerMessage.includes('español') || lowerMessage.includes('français')) {
      return {
        text: "🌍 **AI Translation Service**\n\n**Supported Languages:**\n🇪🇸 Spanish - ¡Hola! ¿Cómo puedo ayudarte?\n🇫🇷 French - Bonjour! Comment puis-je vous aider?\n🇩🇪 German - Hallo! Wie kann ich Ihnen helfen?\n🇮🇹 Italian - Ciao! Come posso aiutarti?\n🇯🇵 Japanese - こんにちは！どのようにお手伝いできますか？\n🇨🇳 Chinese - 你好！我怎么能帮助你？\n\nI can translate our entire conversation!",
        buttons: ['🇪🇸 Español', '🇫🇷 Français', '🇩🇪 Deutsch', '🇮🇹 Italiano', '🇯🇵 日本語', '🇨🇳 中文']
      }
    }
    
    // Smart recommendations based on time
    const hour = new Date().getHours()
    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest') || lowerMessage.includes('what should')) {
      let timeBasedSuggestion = ''
      if (hour < 10) {
        timeBasedSuggestion = '🌅 **Morning Recommendations:**\n• Breakfast at our rooftop restaurant\n• Morning yoga session\n• Beach walk (perfect sunrise views)'
      } else if (hour < 17) {
        timeBasedSuggestion = '☀️ **Afternoon Suggestions:**\n• Pool & spa relaxation\n• City tour with our concierge\n• Lunch at our award-winning restaurant'
      } else {
        timeBasedSuggestion = '🌙 **Evening Experiences:**\n• Sunset cocktails on the terrace\n• Fine dining with ocean views\n• Live jazz in our lounge'
      }
      
      setRecommendationFlow({ active: true, step: 0, data: {} })
      return {
        text: `${timeBasedSuggestion}\n\n🤖 **AI Personal Concierge**\nI'll create a personalized experience just for you!\n\nWhat's your budget range?`,
        buttons: ['Luxury ($400+)', 'Premium ($200-400)', 'Comfort ($100-200)', 'Surprise Me!']
      }
    }
    
    // Mood-based responses
    if (lowerMessage.includes('stressed') || lowerMessage.includes('tired') || lowerMessage.includes('relax')) {
      return {
        text: "😌 **Stress Relief & Relaxation:**\n\n🧘♀️ **Immediate Relief:**\n• Guided meditation (I can play calming sounds)\n• Aromatherapy room service\n• Express spa treatments (15 min)\n\n💆♀️ **Full Wellness Experience:**\n• 90-minute spa package\n• Private yoga session\n• Meditation garden access\n\nLet me help you unwind completely!",
        buttons: ['🎵 Calming Sounds', '🕯️ Aromatherapy', '💆♀️ Spa Booking', '🧘♀️ Meditation']
      }
    }
    
    // Celebration assistance
    if (lowerMessage.includes('anniversary') || lowerMessage.includes('birthday') || lowerMessage.includes('celebration') || lowerMessage.includes('special')) {
      return {
        text: "🎉 **Celebration Planning Assistant!**\n\n✨ **Romantic Packages:**\n• Rose petal room decoration\n• Champagne & chocolate service\n• Private dinner on the beach\n• Couples spa treatment\n\n🎂 **Birthday Specials:**\n• Custom cake from our pastry chef\n• Surprise room decorations\n• Birthday dinner reservations\n• Complimentary photo session\n\nWhat's the special occasion?",
        buttons: ['💕 Anniversary', '🎂 Birthday', '💍 Proposal', '🎓 Graduation', 'Other Celebration']
      }
    }
    
    // Emergency and urgent assistance
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('help') || lowerMessage.includes('problem')) {
      return {
        text: "🚨 **24/7 Emergency Assistance**\n\n**Immediate Help:**\n📞 Front Desk: +1 (555) 123-4567\n🏥 Medical: I can call emergency services\n🔧 Maintenance: Instant room service\n🚗 Transportation: Emergency taxi/Uber\n\n**I'm connecting you to our emergency response team...**\n\n*Response time: Under 2 minutes*",
        buttons: ['🏥 Medical Emergency', '🔧 Room Issue', '🚗 Transportation', '📞 Call Front Desk']
      }
    }
    
    // Smart dining recommendations
    if (lowerMessage.includes('food') || lowerMessage.includes('restaurant') || lowerMessage.includes('dining') || lowerMessage.includes('hungry')) {
      return {
        text: "🍽️ **AI Culinary Concierge**\n\n**Based on current time & weather:**\n🌟 **Recommended Right Now:**\n• Rooftop dining (perfect weather!)\n• Fresh seafood special (chef's choice)\n• Sunset cocktails with appetizers\n\n🍷 **Wine Pairing Available**\n👨🍳 **Chef Elena's Specials:**\n• Truffle risotto with local mushrooms\n• Grilled lobster with herb butter\n• Chocolate soufflé (20 min prep)\n\nDietary restrictions or preferences?",
        buttons: ['🥗 Vegetarian', '🐟 Seafood', '🥩 Steakhouse', '🍷 Wine Pairing', '🌶️ Spicy', '🚫 Allergies']
      }
    }
    
    // Room recommendation system
    if (lowerMessage.includes('recommend') || lowerMessage.includes('ai') || lowerMessage.includes('find')) {
      setRecommendationFlow({ active: true, step: 0, data: {} })
      return {
        text: "🤖 AI Room Recommendation System activated!\n\nWhat's your budget range?",
        buttons: ['Luxury ($400+)', 'Mid-range ($200-400)', 'Budget ($100-200)']
      }
    }
    
    // Room availability questions
    if (lowerMessage.includes('available') || lowerMessage.includes('tomorrow') || lowerMessage.includes('today')) {
      return {
        text: "📅 Room Availability:\n\n• Standard Room - $199/night (Available)\n• Deluxe Room - $399/night (Available)\n• Executive Suite - $599/night (Available)\n• Presidential Suite - $899/night (Available)\n\nWould you like to book one of these rooms?",
        buttons: ['Book Standard', 'Book Deluxe', 'Book Suite', 'Check More Rooms']
      }
    }
    
    // Specific room price questions
    if (lowerMessage.includes('deluxe suite') || lowerMessage.includes('deluxe price')) {
      return { text: "💰 Deluxe Suite Pricing:\n\n• Deluxe Suite: $699/night\n• Executive Suite: $599/night\n• Presidential Suite: $899/night\n\nAll suites include premium amenities, room service, and spa access. Ready to book?" }
    }
    
    if (lowerMessage.includes('standard') && (lowerMessage.includes('price') || lowerMessage.includes('cost'))) {
      return { text: "💰 Standard Room Pricing:\n\n• Standard Room: $199/night\n• Standard Twin: $219/night\n\nIncludes free WiFi, breakfast, and all basic amenities. Would you like to book?" }
    }
    
    if (lowerMessage.includes('presidential') || lowerMessage.includes('luxury')) {
      return { text: "👑 Presidential Suite: $899/night\n\nOur most luxurious accommodation with:\n• Panoramic city views\n• Personal concierge\n• Chef kitchen\n• Marble bathroom with Jacuzzi\n\nShall I help you book this premium suite?" }
    }
    
    // Airport pickup questions
    if (lowerMessage.includes('airport') || lowerMessage.includes('pickup') || lowerMessage.includes('transfer')) {
      return {
        text: "✈️ Airport Services:\n\n• Private luxury transfer: $75 per trip\n• Shared shuttle: $25 per person\n• Available 24/7\n• Book 24 hours in advance\n\nWould you like me to arrange airport pickup for your stay?",
        buttons: ['Book Private Transfer', 'Book Shuttle', 'No Thanks']
      }
    }
    
    // General booking help
    if (lowerMessage.includes('book') || lowerMessage.includes('reservation')) {
      return {
        text: "📋 I can help you book! Here are your options:\n\n1. Use our AI recommendation system\n2. Browse all rooms\n3. Book a specific room type\n\nWhat would you prefer?",
        buttons: ['AI Recommendation', 'Browse Rooms', 'Specific Room']
      }
    }
    
    // Hotel amenities and services
    if (lowerMessage.includes('amenities') || lowerMessage.includes('facilities') || lowerMessage.includes('services')) {
      return { text: "🏨 Hotel Amenities:\n\n• Free high-speed WiFi\n• Swimming pool & spa\n• Fitness center\n• Fine dining restaurant\n• 24/7 room service\n• Concierge service\n• Valet parking\n• Business center\n\nAll included with your stay!" }
    }
    
    // Check-in/out times
    if (lowerMessage.includes('check') || lowerMessage.includes('time')) {
      return { text: "🕐 Check-in & Check-out:\n\n• Check-in: 3:00 PM onwards\n• Check-out: Until 11:00 AM\n• Early check-in: Subject to availability\n• Late check-out: Available for $50\n\nNeed help with your booking dates?" }
    }
    
    // Cancellation policy
    if (lowerMessage.includes('cancel') || lowerMessage.includes('policy')) {
      return { text: "📋 Cancellation Policy:\n\n• Free cancellation up to 48 hours before check-in\n• Cancellations within 48 hours: 1 night charge\n• No-show: Full stay charge\n• Modifications allowed until 24 hours before\n\nWould you like to proceed with booking?" }
    }
    
    // Dining and restaurant
    if (lowerMessage.includes('food') || lowerMessage.includes('restaurant') || lowerMessage.includes('dining')) {
      return { text: "🍽️ Dining Options:\n\n• Gourmet breakfast buffet (included)\n• Fine dining restaurant\n• Rooftop bar & lounge\n• 24/7 room service\n• Private chef (suites only)\n\nReservations recommended for dinner!" }
    }
    
    // Spa and wellness
    if (lowerMessage.includes('spa') || lowerMessage.includes('massage') || lowerMessage.includes('wellness')) {
      return { text: "💆 Spa & Wellness:\n\n• Full-service spa\n• Massage therapy\n• Sauna & steam room\n• Yoga classes\n• Fitness center\n\nSpa access included with suite bookings!" }
    }
    
    // Location and nearby attractions
    if (lowerMessage.includes('location') || lowerMessage.includes('nearby') || lowerMessage.includes('attractions')) {
      return { text: "📍 Prime Location:\n\n• Downtown city center\n• 5 min walk to shopping district\n• 10 min to business district\n• 15 min to beach\n• 30 min to airport\n\nPerfect location for business and leisure!" }
    }
    
    // Price estimator
    if (lowerMessage.includes('estimate') || lowerMessage.includes('calculate') || lowerMessage.includes('total cost') || lowerMessage.includes('price calculator')) {
      setPriceEstimatorFlow({ active: true, step: 0, data: {} })
      return {
        text: "💰 AI Price Estimator activated!\n\nI'll help you calculate the total cost for your stay.\n\nWhich room type are you interested in?",
        buttons: ['Standard Room', 'Deluxe Room', 'Executive Suite', 'Presidential Suite']
      }
    }
    
    // AI personality responses
    if (lowerMessage.includes('how are you') || lowerMessage.includes('hello') || lowerMessage.includes('hi ')) {
      return {
        text: "I'm doing great, thank you! 😊 I'm here to help make your stay perfect. What can I assist you with today?",
        buttons: ['🏨 Room Booking', '💡 Recommendations', '📞 Hotel Services', '❓ General Questions']
      }
    }
    
    // Show off AI capabilities
    if (lowerMessage.includes('cool') || lowerMessage.includes('amazing') || lowerMessage.includes('wow') || lowerMessage.includes('impressive')) {
      return {
        text: "🤖 **ULTRA-AI CAPABILITIES ACTIVATED!**\n\n🧠 **Advanced Features:**\n• Real-time sentiment analysis\n• Predictive booking recommendations\n• Dynamic pricing optimization\n• Behavioral pattern recognition\n• Multi-modal communication\n• Contextual memory system\n\n🎯 **Live Demo Available:**\n• Voice-to-text transcription\n• Image recognition for room matching\n• Real-time language translation\n• Augmented reality room previews\n\n**I'm not just a chatbot - I'm your personal AI concierge!**",
        buttons: ['🎤 Voice Demo', '📸 Image Recognition', '🌍 Translation', '🎮 AR Preview', '🧠 AI Analysis']
      }
    }
    
    // Handle main service categories
    if (lowerMessage.includes('hotel services') || lowerMessage.includes('services')) {
      return {
        text: "🏨 **Hotel Services:**\n\n• Room service & housekeeping\n• Concierge assistance\n• Spa & wellness bookings\n• Restaurant reservations\n• Transportation arrangements\n• Laundry & dry cleaning\n\nWhat service can I help you with?",
        buttons: ['🍽️ Dining', '💆♀️ Spa', '🚗 Transportation', '🧹 Housekeeping']
      }
    }
    
    if (lowerMessage.includes('general questions') || lowerMessage.includes('questions')) {
      return {
        text: "❓ **How can I help you today?**\n\nDo you have any issues that need assistance, or would you prefer to speak with management directly?",
        buttons: ['🚨 I have an issue', '👔 Speak with Management', '📋 General Info', '📞 Contact Details']
      }
    }
    
    // Handle issue reporting
    if (lowerMessage.includes('i have an issue') || lowerMessage.includes('issue')) {
      return {
        text: "🚨 **Issue Assistance**\n\nI'm sorry to hear you're experiencing an issue. Here's how to get immediate help:\n\n📞 **Customer Care (24/7):**\n+1 (555) 123-4567\n\n📧 **Email Support:**\ncustomercare@akinavichotel.com\n\n🏨 **Front Desk:**\nDial '0' from your room phone\n\n**Response time:** Under 5 minutes",
        buttons: ['📞 Call Now', '📧 Send Email', '🏨 Call Front Desk']
      }
    }
    
    // Handle management contact
    if (lowerMessage.includes('speak with management') || lowerMessage.includes('management')) {
      return {
        text: "👔 **Management Contact**\n\n📞 **General Manager:**\n+1 (555) 123-4501\nMr. James Rodriguez\n\n📧 **Management Email:**\nmanagement@akinavichotel.com\n\n📞 **Assistant Manager:**\n+1 (555) 123-4502\nMs. Sarah Chen\n\n**Office Hours:** 9 AM - 6 PM\n**Emergency:** Available 24/7",
        buttons: ['📞 Call GM', '📧 Email Management', '📞 Assistant Manager']
      }
    }
    
    // Handle general info
    if (lowerMessage.includes('general info')) {
      return {
        text: "📋 **General Information:**\n\n• Check-in: 3:00 PM\n• Check-out: 11:00 AM\n• WiFi: Free throughout hotel\n• Parking: Complimentary valet\n• Pet Policy: Pets welcome ($50/night)\n• Business Center: 24/7 access\n\nWhat else would you like to know?",
        buttons: ['🕐 Check-in Times', '🏊 Amenities', '📋 Policies', '📍 Location']
      }
    }
    
    // Handle contact details
    if (lowerMessage.includes('contact details')) {
      return {
        text: "📞 **All Contact Information:**\n\n🏨 **Main Hotel:**\n+1 (555) 123-4567\n\n👔 **Management:**\n+1 (555) 123-4501\n\n🚨 **Customer Care:**\n+1 (555) 123-4567\n\n📧 **Email:**\ninfo@akinavichotel.com\n\n📍 **Address:**\n123 Paradise Boulevard\nParadise City, PC 12345",
        buttons: ['📞 Call Hotel', '📧 Send Email', '📍 Get Directions']
      }
    }
    
    // Default response
    return {
      text: "I'm here to help! 😊 What can I assist you with today?",
      buttons: ['🏨 Room Booking', '💡 Recommendations', '📞 Hotel Services', '❓ General Questions']
    }
  }

  const sendMessage = () => {
    if (!inputMessage.trim()) return

    const userInput = inputMessage
    setInputMessage('')
    addMessage(userInput, 'user')

    // Smart context detection
    if (userInput.toLowerCase().includes('my name is')) {
      const name = userInput.split('my name is')[1].trim().split(' ')[0]
      const updatedProfile = { ...guestProfile, name }
      setGuestProfile(updatedProfile)
      localStorage.setItem('guestProfile', JSON.stringify(updatedProfile))
    }

    // Handle response with AI typing simulation
    simulateTyping(() => {
      let botResponse
      if (recommendationFlow.active) {
        botResponse = handleRecommendationFlow(userInput)
      } else if (priceEstimatorFlow.active) {
        botResponse = handlePriceEstimatorFlow(userInput)
      } else {
        botResponse = getBotResponse(userInput)
      }
      
      if (botResponse) {
        addMessage(botResponse.text, 'agent', botResponse.type || 'text', botResponse.data)
        if (botResponse.buttons) {
          setTimeout(() => {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1]
              return [...prev.slice(0, -1), { ...lastMessage, buttons: botResponse.buttons }]
            })
          }, 800)
        }
        if (botResponse.recommendation) {
          setTimeout(() => {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1]
              return [...prev.slice(0, -1), { ...lastMessage, recommendation: botResponse.recommendation }]
            })
          }, 1200)
        }
      }
    })
  }

  const handleButtonClick = (buttonText) => {
    addMessage(buttonText, 'user')
    
    simulateTyping(() => {
      let botResponse
      
      // Handle special AI features
      if (buttonText.includes('Voice')) {
        handleVoiceFeature(buttonText)
        return
      } else if (buttonText.includes('Translation') || buttonText.includes('🇪🇸') || buttonText.includes('🇫🇷')) {
        handleTranslation(buttonText)
        return
      } else if (buttonText.includes('Virtual Tour') || buttonText === 'Start Tour') {
        handleVirtualTour()
        return
      } else if (buttonText.includes('Weather')) {
        botResponse = getBotResponse('weather')
      } else if (buttonText.includes('Events')) {
        botResponse = getBotResponse('events')
      }
      // Handle recommendation flow buttons
      else if (recommendationFlow.active) {
        botResponse = handleRecommendationFlow(buttonText)
      }
      // Handle price estimator flow buttons
      else if (priceEstimatorFlow.active) {
        botResponse = handlePriceEstimatorFlow(buttonText)
      }
      // Enhanced quick actions
      else if (buttonText === 'Room Prices') {
        botResponse = { text: "💰 **Dynamic Pricing System**\n\n🏨 **Current Rates:**\n• Standard Room: $199/night ⭐⭐⭐\n• Deluxe Room: $399/night ⭐⭐⭐⭐\n• Executive Suite: $599/night ⭐⭐⭐⭐⭐\n• Presidential Suite: $899/night 👑\n\n📊 **Price includes:**\n✅ Gourmet breakfast buffet\n✅ High-speed WiFi\n✅ Spa access\n✅ Concierge service\n\n💡 **Smart tip:** Prices drop 15% for 3+ night stays!" }
      } else if (buttonText.includes('Emergency')) {
        handleEmergency(buttonText)
        return
      } else if (buttonText === '🚨 I have an issue') {
        botResponse = getBotResponse('i have an issue')
      } else if (buttonText === '👔 Speak with Management') {
        botResponse = getBotResponse('speak with management')
      } else if (buttonText === '📋 General Info') {
        botResponse = getBotResponse('general info')
      } else if (buttonText === '📞 Contact Details') {
        botResponse = getBotResponse('contact details')
      } else if (buttonText.includes('Spa')) {
        botResponse = {
          text: "💆♀️ **Luxury Spa Experience**\n\n🌿 **Available Now:**\n• Hot stone massage (90 min) - $180\n• Couples aromatherapy - $320\n• Facial rejuvenation - $120\n• Full body wellness - $250\n\n✨ **Special Packages:**\n• Honeymoon bliss (3 hours) - $450\n• Executive stress relief - $200\n• Birthday pamper package - $300\n\n🎯 **I can book instantly with 20% AI discount!**",
          buttons: ['Book Hot Stone', 'Couples Package', 'Quick Facial', 'Full Wellness', 'Custom Package']
        }
      } else {
        botResponse = getBotResponse(buttonText)
      }
      
      if (botResponse) {
        addMessage(botResponse.text, 'agent', botResponse.type || 'text', botResponse.data)
        if (botResponse.buttons) {
          setTimeout(() => {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1]
              return [...prev.slice(0, -1), { ...lastMessage, buttons: botResponse.buttons }]
            })
          }, 500)
        }
        if (botResponse.recommendation) {
          setTimeout(() => {
            setMessages(prev => {
              const lastMessage = prev[prev.length - 1]
              return [...prev.slice(0, -1), { ...lastMessage, recommendation: botResponse.recommendation }]
            })
          }, 800)
        }
      }
    })
  }
  
  const handleVoiceFeature = (buttonText) => {
    if (buttonText.includes('Start Voice') || buttonText.includes('Voice Mode')) {
      setIsListening(true)
      addMessage("🎤 **Voice Mode Activated!**\n\n• Speak clearly into your microphone\n• I'll transcribe and respond\n• Say 'stop listening' to end\n• Works in multiple languages\n\n**Listening now... Speak away!**", 'agent')
      
      if (window.recognition) {
        window.recognition.start()
      }
    } else if (buttonText.includes('Speech')) {
      addMessage("🔊 **Text-to-Speech Enabled!**\n\nI'll now speak my responses aloud. Perfect for hands-free interaction while you relax!\n\n*Testing voice: Hello! Welcome to AKINAVIC Hotel!*", 'agent')
      
      // Simulate text-to-speech
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Hello! Welcome to AKINAVIC Hotel! I can now speak all my responses.')
        speechSynthesis.speak(utterance)
      }
    }
  }
  
  const handleTranslation = (buttonText) => {
    const languages = {
      '🇪🇸': { code: 'es', name: 'Spanish', greeting: '¡Hola! Ahora puedo ayudarte en español. ¿Qué necesitas?' },
      '🇫🇷': { code: 'fr', name: 'French', greeting: 'Bonjour! Je peux maintenant vous aider en français. Que puis-je faire pour vous?' },
      '🇩🇪': { code: 'de', name: 'German', greeting: 'Hallo! Ich kann Ihnen jetzt auf Deutsch helfen. Wie kann ich Ihnen behilflich sein?' },
      '🇮🇹': { code: 'it', name: 'Italian', greeting: 'Ciao! Ora posso aiutarti in italiano. Di cosa hai bisogno?' },
      '🇯🇵': { code: 'ja', name: 'Japanese', greeting: 'こんにちは！日本語でお手伝いできます。何かご質問はありますか？' },
      '🇨🇳': { code: 'zh', name: 'Chinese', greeting: '你好！我现在可以用中文帮助您。您需要什么帮助？' }
    }
    
    const selectedLang = Object.keys(languages).find(flag => buttonText.includes(flag))
    if (selectedLang) {
      const lang = languages[selectedLang]
      setCurrentLanguage(lang.code)
      setTranslationMode(true)
      addMessage(`🌍 **Language Changed to ${lang.name}**\n\n${lang.greeting}\n\n**All responses will now be in ${lang.name}**\n*Note: This is a demo - real translation would use Google Translate API*`, 'agent')
    }
  }
  
  const handleVirtualTour = () => {
    setVirtualTourActive(true)
    addMessage("🎮 **Virtual Tour Loading...**\n\n🏨 **Presidential Suite - 360° View**\n\n*[Imagine a stunning 360° panoramic view]*\n\n**Tour Controls:**\n🖱️ Click & drag to look around\n🔍 Click hotspots for details\n📱 Tap to navigate on mobile\n\n**Current View:** Marble bathroom with ocean view\n**Available:** Book this exact room", 'agent', 'virtual_tour')
    
    setTimeout(() => {
      addMessage("✨ **Tour Highlight Detected!**\n\nYou're viewing our signature marble bathroom with:\n• Heated floors\n• Rain shower + steam\n• Ocean view bathtub\n• Premium Hermès amenities\n\n**Special offer:** Book now and get complimentary champagne service!", 'agent')
    }, 3000)
  }
  
  const handleEmergency = (buttonText) => {
    if (buttonText.includes('Medical')) {
      addMessage("🚨 **MEDICAL EMERGENCY PROTOCOL**\n\n**Immediate Actions:**\n1. Calling emergency services: 911\n2. Notifying hotel medical staff\n3. Dispatching security to your location\n\n**ETA: 2-3 minutes**\n\n**Stay calm, help is on the way!**\n\n*This is a demo - in real emergency, call 911 directly*", 'agent')
    } else if (buttonText.includes('Room Issue')) {
      addMessage("🔧 **Maintenance Dispatch**\n\n**Issue reported and logged**\n**Technician assigned:** Mike Rodriguez\n**ETA:** 5 minutes\n**Priority:** High\n\n**Temporary solutions:**\n• Backup power available\n• Alternative room ready\n• Complimentary room service\n\n**You'll receive SMS updates**", 'agent')
    }
  }

  const generateCheaperDates = (selectedDate, currentPrice) => {
    const alternatives = []
    const baseDate = new Date(selectedDate)
    
    // Check weekdays (usually cheaper)
    for (let i = 1; i <= 14; i++) {
      const altDate = new Date(baseDate)
      altDate.setDate(baseDate.getDate() + i)
      const dayOfWeek = altDate.getDay()
      
      if (dayOfWeek >= 1 && dayOfWeek <= 4) { // Monday to Thursday
        const discount = Math.floor(Math.random() * 30) + 15 // 15-45% discount
        const newPrice = Math.round(currentPrice * (1 - discount / 100))
        alternatives.push(`• ${altDate.toDateString()}: $${newPrice}/night (${discount}% off)`)
        if (alternatives.length >= 3) break
      }
    }
    
    return alternatives.length > 0 ? alternatives.join('\n') : '• No cheaper dates found in next 2 weeks'
  }
  
  const predictDemand = (checkInDate, nights) => {
    const dayOfWeek = checkInDate.getDay()
    const month = checkInDate.getMonth()
    
    let demandLevel = 'Medium'
    let demandIcon = '📊'
    let advice = ''
    
    // Weekend demand
    if (dayOfWeek === 5 || dayOfWeek === 6) {
      demandLevel = 'High'
      demandIcon = '🔥'
      advice = 'Book soon - weekend rates increase quickly!'
    }
    // Holiday seasons (Dec, July, Aug)
    else if (month === 11 || month === 6 || month === 7) {
      demandLevel = 'Very High'
      demandIcon = '🚨'
      advice = 'Peak season - prices may rise 20-40% if you wait!'
    }
    // Weekdays
    else if (dayOfWeek >= 1 && dayOfWeek <= 4) {
      demandLevel = 'Low'
      demandIcon = '💚'
      advice = 'Great timing! Weekday rates are most affordable.'
    }
    
    return `${demandIcon} ${demandLevel} demand. ${advice}`
  }

  const handlePriceEstimatorFlow = (userInput) => {
    const { step, data } = priceEstimatorFlow
    
    switch (step) {
      case 0: // Room selection
        const roomPrices = {
          'Standard Room': 199,
          'Deluxe Room': 399,
          'Executive Suite': 599,
          'Presidential Suite': 899
        }
        
        setPriceEstimatorFlow(prev => ({
          ...prev,
          step: 1,
          data: { ...prev.data, roomType: userInput, roomPrice: roomPrices[userInput] || 199 }
        }))
        
        return {
          text: `Great! You selected ${userInput} at $${roomPrices[userInput] || 199}/night.\n\nWhat's your check-in date?\n\n(Please enter in format: YYYY-MM-DD or 'tomorrow' or 'next week')`,
        }
        
      case 1: // Check-in date
        let checkInDate = new Date()
        if (userInput.toLowerCase().includes('tomorrow')) {
          checkInDate.setDate(checkInDate.getDate() + 1)
        } else if (userInput.toLowerCase().includes('next week')) {
          checkInDate.setDate(checkInDate.getDate() + 7)
        } else {
          checkInDate = new Date(userInput) || new Date()
        }
        
        setPriceEstimatorFlow(prev => ({
          ...prev,
          step: 2,
          data: { ...prev.data, checkIn: checkInDate }
        }))
        
        return {
          text: `Check-in: ${checkInDate.toDateString()}\n\nWhat's your check-out date?\n\n(Please enter in format: YYYY-MM-DD or number of nights like '3 nights')`,
        }
        
      case 2: // Check-out date
        let checkOutDate
        if (userInput.includes('night')) {
          const nights = parseInt(userInput.match(/\d+/)?.[0] || '1')
          checkOutDate = new Date(data.checkIn)
          checkOutDate.setDate(checkOutDate.getDate() + nights)
        } else {
          checkOutDate = new Date(userInput) || new Date(data.checkIn.getTime() + 24*60*60*1000)
        }
        
        const nights = Math.ceil((checkOutDate - data.checkIn) / (1000 * 60 * 60 * 24))
        
        setPriceEstimatorFlow(prev => ({
          ...prev,
          step: 3,
          data: { ...prev.data, checkOut: checkOutDate, nights }
        }))
        
        return {
          text: `Check-out: ${checkOutDate.toDateString()}\nTotal nights: ${nights}\n\nWould you like to add any extras?`,
          buttons: ['Airport Pickup ($75)', 'Spa Package ($150)', 'Late Checkout ($50)', 'No Extras']
        }
        
      case 3: // Add-ons
        const addOnCosts = {
          'Airport Pickup ($75)': 75,
          'Spa Package ($150)': 150,
          'Late Checkout ($50)': 50,
          'No Extras': 0
        }
        
        const addOnCost = addOnCosts[userInput] || 0
        const roomTotal = data.roomPrice * data.nights
        const totalCost = roomTotal + addOnCost
        const taxes = Math.round(totalCost * 0.12)
        const finalTotal = totalCost + taxes
        
        // Generate cheaper date recommendations
        const cheaperDates = generateCheaperDates(data.checkIn, data.roomPrice)
        const demandPrediction = predictDemand(data.checkIn, data.nights)
        
        setPriceEstimatorFlow({ active: false, step: 0, data: {} })
        
        return {
          text: `💰 **PRICE ESTIMATE**\n\n📅 **Stay Details:**\n• ${data.roomType}\n• ${data.checkIn.toDateString()} to ${data.checkOut.toDateString()}\n• ${data.nights} night${data.nights > 1 ? 's' : ''}\n\n💵 **Cost Breakdown:**\n• Room: $${data.roomPrice}/night × ${data.nights} = $${roomTotal}\n• Add-on: ${userInput} = $${addOnCost}\n• Taxes & Fees: $${taxes}\n\n🎯 **TOTAL ESTIMATE: $${finalTotal}**\n\n📊 **Demand Prediction:** ${demandPrediction}\n\n💡 **Cheaper Alternatives:**\n${cheaperDates}\n\n*Prices subject to availability`,
          buttons: ['Book This Stay', 'See Cheaper Dates', 'New Estimate', 'Modify Dates']
        }
        
      default:
        return { text: "Let me help you start a new price estimate. Which room type interests you?" }
    }
  }



  const handleBookNow = (roomType) => {
    setIsOpen(false)
    navigate('/booking', { state: { selectedRoom: roomType } })
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 w-14 h-14 md:w-16 md:h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* AI Badge */}
        <div className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-green-500 text-white text-xs px-1.5 py-0.5 md:px-2 md:py-1 rounded-full font-bold">
          AI
        </div>
        
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="w-5 h-5 md:w-6 md:h-6 text-slate-900"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="w-5 h-5 md:w-6 md:h-6 text-slate-900"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: 20 }}
            className="fixed z-50 bg-slate-800 rounded-2xl shadow-2xl border border-amber-400/20 overflow-hidden flex flex-col"
            style={{
              bottom: '1rem',
              right: '1rem',
              width: 'min(320px, calc(100vw - 2rem))',
              height: 'min(400px, calc(100vh - 8rem))',
              maxWidth: '320px',
              maxHeight: '400px'
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-4 text-slate-900">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center relative">
                    <span className="text-amber-400 font-bold">🤖</span>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-bold">AI Room Assistant</h3>
                    <p className="text-sm opacity-80">Smart recommendations</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-900/20 hover:bg-slate-900/40 flex items-center justify-center transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="max-w-[85%] space-y-2">
                    <div className={`px-2 md:px-3 py-2 rounded-lg break-words ${
                      message.sender === 'user'
                        ? 'bg-amber-400 text-slate-900'
                        : 'bg-slate-700 text-white'
                    }`}>
                      <p className="text-xs md:text-sm whitespace-pre-line break-words">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">{message.time}</p>
                    </div>
                    
                    {/* Quick Reply Buttons */}
                    {message.buttons && (
                      <div className="flex flex-wrap gap-1">
                        {message.buttons.map((button, index) => (
                          <button
                            key={index}
                            onClick={() => handleButtonClick(button)}
                            className="px-2 py-1 text-xs rounded-full border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 transition-colors"
                          >
                            {button}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    {/* Room Recommendation Card */}
                    {message.recommendation && (
                      <div className="p-3 rounded-lg border-2 border-amber-400 bg-amber-400/10 space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">🏨</span>
                          <h3 className="font-bold text-white text-sm">
                            {message.recommendation.roomType}
                          </h3>
                        </div>
                        
                        <p className="text-xs text-gray-300">
                          {message.recommendation.description}
                        </p>
                        
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-bold text-amber-400 text-sm">
                              {message.recommendation.price}
                            </p>
                            <p className="text-xs text-gray-400">
                              {message.recommendation.availability}
                            </p>
                          </div>
                          
                          <button
                            onClick={() => handleBookNow(message.recommendation.roomType)}
                            className="px-3 py-1 bg-amber-400 text-slate-900 rounded-lg font-semibold text-xs hover:bg-amber-300 transition-colors"
                          >
                            Book Now
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Permanent Footer Menu */}
            <div className="p-2 md:p-3 border-t border-slate-700 bg-slate-800/50">
              <div className="grid grid-cols-2 gap-1 mb-2 md:mb-3">
                <button
                  onClick={() => handleButtonClick('🏨 Room Booking')}
                  className="px-1 md:px-2 py-1 text-xs rounded-full border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 transition-colors truncate"
                >
                  🏨 Booking
                </button>
                <button
                  onClick={() => handleButtonClick('💡 Recommendations')}
                  className="px-1 md:px-2 py-1 text-xs rounded-full border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-slate-900 transition-colors truncate"
                >
                  💡 Tips
                </button>
                <button
                  onClick={() => handleButtonClick('📞 Hotel Services')}
                  className="px-1 md:px-2 py-1 text-xs rounded-full border border-green-400 text-green-400 hover:bg-green-400 hover:text-slate-900 transition-colors truncate"
                >
                  📞 Services
                </button>
                <button
                  onClick={() => handleButtonClick('❓ General Questions')}
                  className="px-1 md:px-2 py-1 text-xs rounded-full border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-slate-900 transition-colors truncate"
                >
                  ❓ Help
                </button>
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-600">

              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="mb-2 flex items-center gap-2 text-amber-400 text-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                  <span>AI is thinking...</span>
                </div>
              )}
              
              <div className="flex gap-1 md:gap-2">
                <button
                  onClick={() => {
                    if (isListening) {
                      setIsListening(false)
                      if (window.recognition) window.recognition.stop()
                    } else {
                      handleButtonClick('🎤 Start Voice Chat')
                    }
                  }}
                  className={`px-2 md:px-3 py-2 rounded-lg transition-colors flex items-center shrink-0 ${
                    isListening 
                      ? 'bg-red-500 text-white animate-pulse' 
                      : 'bg-slate-600 text-gray-300 hover:bg-slate-500'
                  }`}
                >
                  {isListening ? '🔴' : '🎤'}
                </button>
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={isListening ? "🎤 Listening..." : "Ask me anything..."}
                  className="flex-1 min-w-0 px-2 md:px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-xs md:text-sm focus:outline-none focus:border-amber-400"
                  disabled={isListening}
                />
                <button
                  onClick={sendMessage}
                  disabled={isListening}
                  className="px-2 md:px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 rounded-lg hover:from-amber-300 hover:to-orange-400 transition-all duration-300 flex items-center gap-1 disabled:opacity-50 shrink-0"
                >
                  <span className="text-xs font-bold">🚀</span>
                  <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default LiveChat