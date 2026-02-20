import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getAvailableUnits, isRoomAvailable, initializeInventory } from './roomInventory'
import SearchAndFilter from './components/SearchAndFilter'
import TestimonialsSlider from './components/TestimonialsSlider'
import LiveChat from './components/LiveChat'
import AIImageSearch from './components/AIImageSearch'

function RoomsPage() {
    const [isVisible, setIsVisible] = useState(false)
    const navigate = useNavigate()
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [roomInventory, setRoomInventory] = useState({})
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [aiFilteredRooms, setAiFilteredRooms] = useState([])
    const [filters, setFilters] = useState({
        priceRange: '',
        sizeRange: '',
        feature: ''
    })
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('theme')
        return saved ? saved === 'dark' : false
    })

    useEffect(() => {
        localStorage.setItem('theme', isDark ? 'dark' : 'light')
    }, [isDark])

    const rooms = [
        // Standard Rooms
        {
            category: 'Standard',
            name: 'Standard Room',
            price: '$199/night',
            size: '250 sq ft',
            bedType: 'Queen Bed',
            image: 'https://media.istockphoto.com/id/2233709939/photo/a-southeast-asian-hotel-worker-meticulously-arranges-pillows-on-a-crisp-white-bed-in-a.jpg?s=612x612&w=0&k=20&c=iqimH0d531x6MrtVbrHP9szRVoa4FHQ7-GLn6vpxOmg=',
            features: ['Free WiFi', 'Air Conditioning', 'Flat-screen TV', 'Private Bathroom', 'Work Desk'],
            description: 'Comfortable and affordable accommodation perfect for business travelers and leisure guests.'
        },
        {
            category: 'Standard',
            name: 'Standard Twin Room',
            price: '$219/night',
            size: '280 sq ft',
            bedType: '2 Twin Beds',
            image: 'https://media.istockphoto.com/id/1064469726/photo/modern-hotel-room-with-twin-beds-interior.jpg?s=612x612&w=0&k=20&c=MqWycbUZzOlXTzykdz3JvJmz9p5G6X9_zoaLSQr_XgA=',
            features: ['Free WiFi', 'Air Conditioning', 'Flat-screen TV', 'Private Bathroom', 'Reading Area'],
            description: 'Ideal for friends or colleagues traveling together with separate sleeping areas.'
        },
        // Deluxe Rooms
        {
            category: 'Deluxe',
            name: 'Deluxe Room',
            price: '$399/night',
            size: '350 sq ft',
            bedType: 'King Bed',
            image: 'https://media.istockphoto.com/id/2191257218/photo/a-modern-bedroom-with-a-stylish-bed-warm-tones-wooden-accents-and-soft-textiles-creating-a.jpg?s=612x612&w=0&k=20&c=Vc5kODpErBE34-eS1z_WQP2JnMeEdrfKNGI0Xbo9jZ0=',
            features: ['Premium Bedding', 'City View', 'Rain Shower', 'Minibar', 'Premium Toiletries', 'Work Area'],
            description: 'Spacious rooms with premium amenities and stunning city views for a luxurious stay.'
        },
        {
            category: 'Deluxe',
            name: 'Deluxe Ocean View',
            price: '$449/night',
            size: '380 sq ft',
            bedType: 'King Bed',
            image: 'https://media.istockphoto.com/id/2193816462/photo/bed-on-wooden-floor-of-bright-bedroom.jpg?s=612x612&w=0&k=20&c=eXABBoYprerEHUkTVjr11EYLThrS2CzRSrsWK0C-4wE=',
            features: ['Ocean View', 'Balcony', 'Premium Bedding', 'Spa Bath', 'Minibar', 'Beach Access'],
            description: 'Breathtaking ocean views with direct beach access and premium spa amenities.'
        },
        {
            category: 'Deluxe',
            name: 'Deluxe Garden View',
            price: '$379/night',
            size: '360 sq ft',
            bedType: 'King Bed',
            image: 'https://media.istockphoto.com/id/1066863894/photo/minimal-sofa-located-at-the-window-with-garden-view-3d-render.jpg?s=612x612&w=0&k=20&c=KzlT5nhfcrQXjzTloMXmLCaifTAZv2gAE9izoCkr5C4=',
            features: ['Garden View', 'Balcony', 'Premium Bedding', 'Marble Bath', 'Minibar', 'Lounge Area'],
            description: 'Serene garden views with lush tropical surroundings and premium facilities.'
        },
        // Suite Rooms
        {
            category: 'Suite',
            name: 'Executive Suite',
            price: '$599/night',
            size: '550 sq ft',
            bedType: 'King Bed + Sofa',
            image: 'https://media.istockphoto.com/id/2206946553/photo/hotel-manager-in-the-room.jpg?s=612x612&w=0&k=20&c=pfD13PIk46D_7MdBJm7fanvrGS0s8mVir7e8LPEpgts=',
            features: ['Living Area', 'Separate Bedroom', 'Work Station', 'Premium Toiletries', 'Robes & Slippers', 'Nespresso Machine'],
            description: 'Elegant suite with separate living and sleeping areas, perfect for extended stays.'
        },
        {
            category: 'Suite',
            name: 'Deluxe Suite',
            price: '$699/night',
            size: '600 sq ft',
            bedType: 'King Bed + Sofa Bed',
            image: 'https://media.istockphoto.com/id/2213411469/photo/photorealistic-3d-render-of-a-premium-hotel-bedroom.jpg?s=612x612&w=0&k=20&c=0orkasa78xjFbY-qiltD58oT6yqhCCeM632clCdpSDo=',
            features: ['Living Area', 'Separate Bedroom', 'City View', 'Jacuzzi Tub', 'Rain Shower', 'Executive Lounge Access'],
            description: 'Luxurious suite with modern design and high-end amenities for ultimate comfort.'
        },
        {
            category: 'Suite',
            name: 'Presidential Suite',
            price: '$899/night',
            size: '800 sq ft',
            bedType: 'King Bed + Sofa Bed',
            image: 'https://media.istockphoto.com/id/471842800/photo/classic-living-room-interior.jpg?s=612x612&w=0&k=20&c=S997CnIISM4-ejN3vSngx4ZIwxD-GvdV41-8qd_8fPE=',
            features: ['Panoramic View', 'Living Room', 'Chef Kitchen', 'Marble Bathroom', 'Jacuzzi', 'Personal Concierge'],
            description: 'Our most luxurious accommodation with panoramic views and premium service.'
        },
        {
            category: 'Suite',
            name: 'Honeymoon Suite',
            price: '$799/night',
            size: '700 sq ft',
            bedType: 'King Bed',
            image: 'https://media.istockphoto.com/id/157316138/photo/beautiful-romantic-honeymoon-hotel-suite-empty-copy-space.jpg?s=612x612&w=0&k=20&c=W-8Kh1flB8J-6DjlRg525k-L0briklgZNs62tzRFX6k=',
            features: ['Romantic Setup', 'Private Balcony', 'Jacuzzi for Two', 'Champagne Service', 'Rose Petals', 'Spa Bath'],
            description: 'Perfect romantic retreat with special touches for couples celebrating special moments.'
        },
        // Presidential Villas
        {
            category: 'Villa',
            name: 'Royal Presidential Villa',
            price: '$1,299/night',
            size: '1,200 sq ft',
            bedType: 'Master King Bed + 2 Guest Beds',
            image: 'https://media.istockphoto.com/id/512218476/photo/interior-of-a-luxury-hotel-room.jpg?s=612x612&w=0&k=20&c=AA8x6xl15kR_KlJ1i9wdKpNNDzYUdM7AdLFMI5CPxko=',
            features: ['Private Pool', 'Infinity Terrace', 'Chef Kitchen', 'Marble Spa', 'Concierge Service', 'Ocean View'],
            description: 'Ultimate luxury villa with private pool, infinity terrace, and dedicated concierge service.'
        },
        {
            category: 'Villa',
            name: 'Oceanfront Palace Villa',
            price: '$1,399/night',
            size: '1,400 sq ft',
            bedType: 'Master King Bed + 2 Guest Suites',
            image: 'https://media.istockphoto.com/id/921314896/photo/renovated-promenade-on-the-sea-shore-in-campeche-mexico.jpg?s=612x612&w=0&k=20&c=4zKo7tN2A683RAfvy1rqX1m7CX_XK1Xcuz4ZXwXBu04=',
            features: ['Direct Beach Access', 'Private Pool & Spa', 'Full Kitchen', 'Sunset Terrace', 'Wine Cellar', 'Personal Chef'],
            description: 'Exclusive beachfront villa with private pool, full kitchen, and exclusive personal chef service.'
        },
        {
            category: 'Villa',
            name: 'Signature Penthouse Villa',
            price: '$1,499/night',
            size: '1,500 sq ft',
            bedType: 'Master Bed + 2 Suites + Guest Room',
            image: 'https://media.istockphoto.com/id/652440100/photo/modern-style-of-living-room-with-bed-and-sea-view.jpg?s=612x612&w=0&k=20&c=U8Gl-ffUKmIGD6AYktSkoyY66Xnpc4QT_tKptY03qo8=',
            features: ['Rooftop Pool', 'Full Entertainment', 'Panoramic Views', 'Private Elevator', 'Spa & Sauna', 'Premium Concierge'],
            description: 'Signature penthouse with rooftop pool, full entertainment suite, and premium amenities throughout.'
        },
    ]

    useEffect(() => {
        setIsVisible(true)
        setAiFilteredRooms(rooms)

        // Initialize inventory
        initializeInventory()

        // Load current inventory for all rooms
        const loadInventory = () => {
            const inventory = {}
            rooms.forEach((room, idx) => {
                inventory[idx] = getAvailableUnits(idx)
            })
            setRoomInventory(inventory)
        }

        loadInventory()

        // Restore scroll position when returning from room details
        const savedScrollY = sessionStorage.getItem('roomsPageScrollY')
        if (savedScrollY) {
            window.scrollTo(0, parseInt(savedScrollY))
            sessionStorage.removeItem('roomsPageScrollY')
        }

        // Update inventory when window gains focus (returning from booking)
        const handleFocus = () => loadInventory()
        window.addEventListener('focus', handleFocus)

        return () => {
            window.removeEventListener('focus', handleFocus)
        }
    }, [])

    // Enhanced filtering logic
    const filteredRooms = aiFilteredRooms.filter(room => {
        // Category filter
        if (selectedCategory !== 'all' && room.category !== selectedCategory) return false
        
        // Search filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase()
            const matchesName = room.name.toLowerCase().includes(searchLower)
            const matchesFeatures = room.features.some(feature => 
                feature.toLowerCase().includes(searchLower)
            )
            const matchesDescription = room.description.toLowerCase().includes(searchLower)
            if (!matchesName && !matchesFeatures && !matchesDescription) return false
        }
        
        // Price filter
        if (filters.priceRange) {
            const price = parseInt(room.price.replace(/[^0-9]/g, ''))
            const [min, max] = filters.priceRange.split('-').map(p => p.replace('+', ''))
            if (max) {
                if (price < parseInt(min) || price > parseInt(max)) return false
            } else {
                if (price < parseInt(min)) return false
            }
        }
        
        // Size filter
        if (filters.sizeRange) {
            const size = parseInt(room.size.replace(/[^0-9]/g, ''))
            const [min, max] = filters.sizeRange.split('-').map(s => s.replace('+', ''))
            if (max) {
                if (size < parseInt(min) || size > parseInt(max)) return false
            } else {
                if (size < parseInt(min)) return false
            }
        }
        
        // Feature filter
        if (filters.feature) {
            if (!room.features.some(feature => feature.includes(filters.feature))) return false
        }
        
        return true
    })

    const handleSearch = (term) => {
        setSearchTerm(term)
    }

    const handleFilter = (filterType, value) => {
        setFilters(prev => ({ ...prev, [filterType]: value }))
    }

    const handleAIFilter = (aiFiltered) => {
        setAiFilteredRooms(aiFiltered)
    }

    const categories = ['all', 'Standard', 'Deluxe', 'Suite', 'Villa']

    return (
        <>
            {/* Fixed Header */}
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
                            <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); }} className="text-amber-400 font-semibold">
                                Rooms
                            </button>
                            <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                                Gallery
                            </button>
                            <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                                Services
                            </button>
                            <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                                About
                            </button>
                            <button onClick={() => {
                                const { requireLogin } = require('./utils/authGuard')
                                if (requireLogin(navigate, 'contact us')) {
                                    navigate('/contact')
                                    window.scrollTo(0, 0)
                                }
                            }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                                Contact
                            </button>
                            <button onClick={() => {
                                const { requireLogin } = require('./utils/authGuard')
                                if (requireLogin(navigate, 'access admin panel')) {
                                    navigate('/admin')
                                    window.scrollTo(0, 0)
                                }
                            }} className="hover:text-amber-400 transition-colors duration-300 font-semibold">
                                Admin Panel
                            </button>
                            <button
                                onClick={() => setIsDark(!isDark)}
                                className="p-2 rounded-lg bg-amber-400/10 hover:bg-amber-400/20 transition-colors"
                            >
                                {isDark ? '☀️' : '🌙'}
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden flex items-center gap-3">
                            <button
                                onClick={() => setIsDark(!isDark)}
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
                            <button onClick={() => { navigate('/rooms'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className="text-amber-400 font-semibold text-center">
                                Rooms
                            </button>
                            <button onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                                Gallery
                            </button>
                            <button onClick={() => { navigate('/services'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                                Services
                            </button>
                            <button onClick={() => { navigate('/about'); window.scrollTo(0, 0); setIsMobileMenuOpen(false); }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                                About
                            </button>
                            <button onClick={() => {
                                const { requireLogin } = require('./utils/authGuard')
                                if (requireLogin(navigate, 'contact us')) {
                                    navigate('/contact')
                                    window.scrollTo(0, 0)
                                    setIsMobileMenuOpen(false)
                                }
                            }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                                Contact
                            </button>
                            <button onClick={() => {
                                const { requireLogin } = require('./utils/authGuard')
                                if (requireLogin(navigate, 'access admin panel')) {
                                    navigate('/admin')
                                    window.scrollTo(0, 0)
                                    setIsMobileMenuOpen(false)
                                }
                            }} className={`${isDark ? 'text-white' : 'text-black'} hover:text-amber-400 transition-colors duration-300 font-semibold text-center`}>
                                Admin Panel
                            </button>
                        </nav>
                    )}
                </div>
            </header>

            <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'} transition-colors duration-300 pt-24`}>
                {/* Animated Background */}
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(217,119,6,0.15),transparent_50%)]"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(234,88,12,0.15),transparent_50%)]"></div>
                </div>

                {/* Animated Background Blobs */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow top-20 left-10"></div>
                    <div className="absolute w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob-slow right-10 bottom-20" style={{ animationDelay: '3s' }}></div>
                </div>



            {/* Page Header */}
            <motion.section 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 py-20 px-4"
            >
                <div className="max-w-6xl mx-auto text-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 ${
                            isDark ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                        Our Rooms & Suites
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto ${
                            isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                    >
                        Discover our collection of luxurious accommodations designed for your comfort and convenience
                    </motion.p>
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: 80 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full mt-6"
                    ></motion.div>
                </div>
            </motion.section>

            {/* AI Image Search */}
            <section className="relative z-10 py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <AIImageSearch rooms={rooms} onFilteredRooms={handleAIFilter} />
                </div>
            </section>

            {/* Search and Filter */}
            <section className="relative z-10 py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <SearchAndFilter 
                        onSearch={handleSearch}
                        onFilter={handleFilter}
                        filters={filters}
                    />
                </div>
            </section>

            {/* Category Filter */}
            <section className="relative z-10 py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-bold text-sm sm:text-base transition-all duration-300 capitalize ${selectedCategory === category
                                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 shadow-lg shadow-amber-500/50'
                                    : 'border-2 border-amber-400/50 text-amber-300 hover:border-amber-400 hover:bg-amber-400/10'
                                    }`}
                            >
                                {category === 'all' ? 'All Rooms' : category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Rooms Grid */}
            <section id="rooms" className="relative z-10 py-16 px-4 pb-32">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredRooms.map((room, idx) => (
                            <div
                                key={idx}
                                onClick={() => {
                                    sessionStorage.setItem('roomsPageScrollY', window.scrollY)
                                    navigate(`/room/${idx}`)
                                }}
                                className={`group rounded-2xl overflow-hidden border border-amber-400/20 hover:border-amber-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/30 cursor-pointer transform hover:scale-105 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                                    }`}
                                style={{
                                    transitionDelay: `${idx * 100}ms`
                                }}
                            >
                                {/* Image Container */}
                                <div className="relative h-56 overflow-hidden bg-slate-800">
                                    <img
                                        src={room.image}
                                        alt={room.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/20 transition-all duration-300"></div>
                                    <div className="absolute top-4 right-4 bg-amber-400 text-slate-900 px-4 py-2 rounded-full font-bold text-sm">
                                        {room.category}
                                    </div>
                                </div>

                                {/* Content Container */}
                                <div className="p-4 sm:p-6 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm">
                                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                                        {room.name}
                                    </h3>
                                    <p className="text-amber-400 font-bold text-xl sm:text-2xl mb-4">{room.price}</p>
                                    <p className="text-gray-400 text-xs sm:text-sm mb-4 line-clamp-2">{room.description}</p>

                                    {/* Room Details */}
                                    <div className="space-y-2 mb-4 text-sm text-gray-300">
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400">Size:</span>
                                            <span className="font-semibold">{room.size}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-400">Bed Type:</span>
                                            <span className="font-semibold">{room.bedType}</span>
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div className="mb-4">
                                        <p className="text-xs text-gray-400 mb-2">Amenities:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {room.features.slice(0, 4).map((feature, i) => (
                                                <span key={i} className="text-xs bg-amber-400/20 text-amber-300 px-2 py-1 rounded-full">
                                                    {feature}
                                                </span>
                                            ))}
                                            {room.features.length > 4 && (
                                                <span className="text-xs bg-amber-400/20 text-amber-300 px-2 py-1 rounded-full">
                                                    +{room.features.length - 4} more
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-3">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                const { requireLogin } = require('./utils/authGuard')
                                                if (requireLogin(navigate, 'book a room')) {
                                                    navigate(`/booking?room=${idx}`)
                                                }
                                            }}
                                            disabled={!isRoomAvailable(idx)}
                                            className={`flex-1 py-2 font-bold rounded-lg transition-all duration-300 ${isRoomAvailable(idx)
                                                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 hover:shadow-lg group-hover:shadow-amber-500/50'
                                                : 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                                                }`}
                                        >
                                            {isRoomAvailable(idx) ? 'Book Now' : 'Fully Booked'}
                                        </button>
                                        <div className={`flex-1 py-2 rounded-lg text-center font-bold text-sm transition-all duration-300 ${isRoomAvailable(idx)
                                            ? (roomInventory[idx] || 0) <= 3
                                                ? 'bg-orange-500/20 border-2 border-orange-400 text-orange-300'
                                                : 'bg-green-500/20 border-2 border-green-400 text-green-300'
                                            : 'bg-red-500/20 border-2 border-red-400 text-red-300'
                                            }`}>
                                            {isRoomAvailable(idx)
                                                ? `${roomInventory[idx] || 0} Available`
                                                : 'Unavailable'}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <TestimonialsSlider />

            {/* CTA Section */}
            <motion.section 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 py-20 bg-gradient-to-r from-amber-600/20 to-orange-600/20 px-4 text-center border-t border-amber-400/20"
            >
                <div className="max-w-4xl mx-auto">
                    <motion.h2 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className={`text-5xl md:text-6xl font-black mb-6 ${
                            isDark ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                        Special Offers
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className={`text-xl mb-8 ${
                            isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}
                    >
                        Book 3 nights or more and get 15% off. Use code: LUXURY15
                    </motion.p>
                </div>
            </motion.section>

            {/* Footer */}
            <footer id="contact" className="relative z-10 border-t border-amber-400/10 py-16 px-4 bg-slate-950/80 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-amber-400 mb-4">AKINAVIC</h3>
                            <p className="text-gray-400">Luxury hospitality redefined for the discerning traveler.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><button onClick={() => navigate('/home')} className="hover:text-amber-400 transition-colors">Home</button></li>
                                <li><a href="#rooms" className="hover:text-amber-400 transition-colors">Rooms</a></li>
                                <li><a href="#about" className="hover:text-amber-400 transition-colors">About</a></li>
                                <li><a href="#features" className="hover:text-amber-400 transition-colors">Features</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li>📞 +1 (555) 123-4567</li>
                                <li>📧 info@akinavic.com</li>
                                <li>📍 123 Luxury Ave, Paradise City</li>
                                <li>🕐 24/7 Support</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white mb-4">Follow Us</h4>
                            <div className="flex gap-4">
                                {['f', 'i', 't', 'in'].map((social, idx) => (
                                    <a key={idx} href="#" className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center hover:bg-amber-400/50 transition-colors text-amber-400 font-bold text-lg">
                                        {social}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-amber-400/20 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-500 text-center md:text-left">
                                &copy; 2025 AKINAVIC Hotel. All rights reserved.
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm">
                                <button onClick={() => navigate('/privacy')} className="text-gray-500 hover:text-amber-400 transition-colors">
                                    Privacy Policy
                                </button>
                                <button onClick={() => navigate('/terms')} className="text-gray-500 hover:text-amber-400 transition-colors">
                                    Terms & Conditions
                                </button>
                                <span className="text-green-500 flex items-center gap-1">
                                    🔒 SSL Secured
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            <style>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -60px) scale(1.1); }
          66% { transform: translate(-40px, 30px) scale(0.9); }
        }

        .animate-blob-slow {
          animation: blob-slow 8s ease-in-out infinite;
        }
      `}</style>
                {/* Live Chat */}
                <LiveChat />
            </div>
        </>
    )
}

export default RoomsPage
