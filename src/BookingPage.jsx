import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getAvailableUnits, isRoomAvailable, bookRoom, initializeInventory } from './roomInventory'
import { useTheme } from './context/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import BrandLogo from './components/BrandLogo'
import LiveChat from './components/LiveChat'
import { requireLogin } from './utils/authGuard'

function BookingPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const preSelectedRoomId = searchParams.get('room')
    const { isDark, colors } = useTheme()

    const [isVisible, setIsVisible] = useState(false)
    const [roomInventory, setRoomInventory] = useState({})
    const [formData, setFormData] = useState({
        checkIn: '',
        checkOut: '',
        guests: 1,
        roomId: preSelectedRoomId || '',
        name: '',
        email: '',
        phone: ''
    })

    const [errors, setErrors] = useState({})

    useEffect(() => {
        // Check if user is logged in for booking
        if (!requireLogin(navigate, 'book a room')) {
            return
        }

        window.scrollTo(0, 0)
        setIsVisible(true)

        // Initialize inventory
        initializeInventory()

        // Load current inventory for all rooms
        const inventory = {}
        allRooms.forEach(room => {
            inventory[room.id] = getAvailableUnits(room.id)
        })
        setRoomInventory(inventory)
    }, [navigate])

    // All rooms data
    const allRooms = [
        { id: 0, name: 'Standard Room', price: 199, category: 'Standard', maxGuests: 2 },
        { id: 1, name: 'Standard Twin Room', price: 219, category: 'Standard', maxGuests: 2 },
        { id: 2, name: 'Deluxe Room', price: 399, category: 'Deluxe', maxGuests: 3 },
        { id: 3, name: 'Deluxe Ocean View', price: 449, category: 'Deluxe', maxGuests: 3 },
        { id: 4, name: 'Deluxe Garden View', price: 379, category: 'Deluxe', maxGuests: 3 },
        { id: 5, name: 'Executive Suite', price: 599, category: 'Suite', maxGuests: 4 },
        { id: 6, name: 'Deluxe Suite', price: 699, category: 'Suite', maxGuests: 4 },
        { id: 7, name: 'Presidential Suite', price: 899, category: 'Suite', maxGuests: 5 },
        { id: 8, name: 'Honeymoon Suite', price: 799, category: 'Suite', maxGuests: 2 },
        { id: 9, name: 'Royal Presidential Villa', price: 1299, category: 'Villa', maxGuests: 5 },
        { id: 10, name: 'Oceanfront Palace Villa', price: 1399, category: 'Villa', maxGuests: 5 },
        { id: 11, name: 'Signature Penthouse Villa', price: 1499, category: 'Villa', maxGuests: 5 }
    ]

    // Calculate number of nights and total price
    const calculatePrice = () => {
        if (!formData.checkIn || !formData.checkOut || !formData.roomId) {
            return { nights: 0, total: 0, pricePerNight: 0 }
        }

        const checkInDate = new Date(formData.checkIn)
        const checkOutDate = new Date(formData.checkOut)
        const timeDiff = checkOutDate - checkInDate
        const nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24))

        if (nights <= 0) {
            return { nights: 0, total: 0, pricePerNight: 0 }
        }

        const selectedRoom = allRooms.find(room => room.id === parseInt(formData.roomId))
        const pricePerNight = selectedRoom ? selectedRoom.price : 0
        const total = nights * pricePerNight

        return { nights, total, pricePerNight }
    }

    const { nights, total, pricePerNight } = calculatePrice()

    const handleChange = (e) => {
        const { name, value } = e.target

        if (name === 'roomId') {
            const selectedRoom = allRooms.find(r => r.id === parseInt(value))
            const maxGuests = selectedRoom ? selectedRoom.maxGuests : 5

            setFormData(prev => ({
                ...prev,
                [name]: value,
                // Reset guests if current selection exceeds new max
                guests: prev.guests > maxGuests ? maxGuests : prev.guests
            }))
        } else {
            setFormData(prev => ({ ...prev, [name]: value }))
        }

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }))
        }

        // Auto-set checkout date if checkin is selected and checkout is empty
        if (name === 'checkIn' && value && !formData.checkOut) {
            const checkInDate = new Date(value)
            const checkOutDate = new Date(checkInDate)
            checkOutDate.setDate(checkOutDate.getDate() + 1)
            setFormData(prev => ({ 
                ...prev, 
                [name]: value,
                checkOut: checkOutDate.toISOString().split('T')[0]
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required'
        if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required'
        if (!formData.roomId) newErrors.roomId = 'Please select a room'
        if (!formData.name.trim()) newErrors.name = 'Name is required'
        if (!formData.email.trim()) newErrors.email = 'Email is required'
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (formData.email && !emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format'
        }

        // Validate dates
        if (formData.checkIn && formData.checkOut) {
            const checkInDate = new Date(formData.checkIn)
            const checkOutDate = new Date(formData.checkOut)
            if (checkOutDate <= checkInDate) {
                newErrors.checkOut = 'Check-out must be after check-in'
            }
        }

        // Validate check-in is not in the past
        if (formData.checkIn) {
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            const checkInDate = new Date(formData.checkIn)
            if (checkInDate < today) {
                newErrors.checkIn = 'Check-in date cannot be in the past'
            }
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        // Check if room is still available
        if (!isRoomAvailable(parseInt(formData.roomId))) {
            setErrors(prev => ({ ...prev, roomId: 'This room is no longer available' }))
            return
        }

        // Get selected room details
        const selectedRoom = allRooms.find(room => room.id === parseInt(formData.roomId))

        // Deduct room from inventory
        const bookingSuccess = bookRoom(parseInt(formData.roomId))

        if (!bookingSuccess) {
            setErrors(prev => ({ ...prev, roomId: 'Booking failed. Room not available.' }))
            return
        }

        // Create booking object
        const booking = {
            ...formData,
            roomName: selectedRoom.name,
            roomCategory: selectedRoom.category,
            pricePerNight,
            nights,
            totalPrice: total,
            bookingDate: new Date().toISOString(),
            bookingId: `BK${Date.now()}`
        }

        // Save to localStorage
        const existingBookings = JSON.parse(localStorage.getItem('hotelBookings') || '[]')
        existingBookings.push(booking)
        localStorage.setItem('hotelBookings', JSON.stringify(existingBookings))

        // Save current booking for confirmation page
        localStorage.setItem('currentBooking', JSON.stringify(booking))

        // Redirect to confirmation page
        navigate('/confirmation')
    }

    const getTodayDate = () => {
        const today = new Date()
        return today.toISOString().split('T')[0]
    }

    const getTomorrowDate = () => {
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        return tomorrow.toISOString().split('T')[0]
    }

    return (
        <>
            {/* Fixed Header */}
            <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b" style={{ backgroundColor: isDark ? `${colors.bg.primary}e6` : '#1e40afb3', borderColor: `${colors.accent.primary}10` }}>
                <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
                    <div
                        onClick={() => navigate('/')}
                        className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                    >
                        <BrandLogo size="default" />
                    </div>
                    <div className="flex items-center gap-4">
                        <ThemeToggle />
                        <nav className="flex gap-4 items-center">
                            <button onClick={() => navigate('/blog')} className="transition-colors font-semibold" style={{ color: colors.text.primary }} onMouseEnter={(e) => e.target.style.color = colors.accent.primary} onMouseLeave={(e) => e.target.style.color = colors.text.primary}>Blog</button>
                            <button
                                onClick={() => navigate('/rooms')}
                                className="px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
                                style={{ background: `linear-gradient(to right, ${colors.accent.primary}, ${colors.accent.secondary})`, color: '#ffffff' }}
                            >
                                Back to Rooms
                            </button>
                        </nav>
                    </div>
                </div>
            </header>

            <div className="min-h-screen pt-24" style={{ backgroundColor: colors.bg.primary }}>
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

            {/* Booking Form */}
            <section className="relative z-10 py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        {/* Title */}
                        <div className="text-center mb-12">
                            <h1 className="text-5xl md:text-6xl font-black mb-4" style={{ color: colors.text.primary }}>Book Your Stay</h1>
                            <div className="w-20 h-1 rounded-full mx-auto" style={{ background: `linear-gradient(to right, ${colors.accent.primary}, ${colors.accent.secondary})` }}></div>
                            <p className="mt-4 text-lg" style={{ color: colors.text.secondary }}>Complete the form below to reserve your room</p>
                        </div>

                        {/* Form Card */}
                        <div className="backdrop-blur-sm border rounded-2xl p-8" style={{ backgroundColor: colors.bg.card, borderColor: `${colors.accent.primary}20` }}>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Date Selection */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Check-in Date */}
                                    <div>
                                        <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Check-in Date *</label>
                                        <input
                                            type="date"
                                            name="checkIn"
                                            value={formData.checkIn}
                                            onChange={handleChange}
                                            min={getTodayDate()}
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                            style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                            onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                            onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                        />
                                        {errors.checkIn && <p className="text-red-400 text-sm mt-1">{errors.checkIn}</p>}
                                    </div>

                                    {/* Check-out Date */}
                                    <div>
                                        <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Check-out Date *</label>
                                        <input
                                            type="date"
                                            name="checkOut"
                                            value={formData.checkOut}
                                            onChange={handleChange}
                                            min={formData.checkIn || getTomorrowDate()}
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                            style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                            onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                            onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                        />
                                        {errors.checkOut && <p className="text-red-400 text-sm mt-1">{errors.checkOut}</p>}
                                    </div>
                                </div>

                                {/* Room and Guests */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Room Selection */}
                                    <div>
                                        <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Select Room Type *</label>
                                        <select
                                            name="roomId"
                                            value={formData.roomId}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                            style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                            onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                            onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                        >
                                            <option value="">Choose a room...</option>
                                            {allRooms.map(room => {
                                                const available = roomInventory[room.id] || 0
                                                const isAvailable = available > 0
                                                return (
                                                    <option key={room.id} value={room.id} disabled={!isAvailable}>
                                                        {room.name} - ${room.price}/night - {isAvailable ? `${available} left` : 'Fully Booked'}
                                                    </option>
                                                )
                                            })}
                                        </select>
                                        {errors.roomId && <p className="text-red-400 text-sm mt-1">{errors.roomId}</p>}
                                    </div>

                                    {/* Number of Guests */}
                                    <div>
                                        <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Number of Guests *</label>
                                        <select
                                            name="guests"
                                            value={formData.guests}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                            style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                            onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                            onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                        >
                                            {Array.from({ length: formData.roomId ? (allRooms.find(r => r.id === parseInt(formData.roomId))?.maxGuests || 5) : 5 }, (_, i) => i + 1).map(num => (
                                                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Guest Information */}
                                <div className="border-t pt-6" style={{ borderColor: `${colors.accent.primary}20` }}>
                                    <h3 className="text-2xl font-bold mb-4" style={{ color: colors.text.primary }}>Guest Information</h3>

                                    {/* Full Name */}
                                    <div className="mb-4">
                                        <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Full Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your full name"
                                            className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                            style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                            onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                            onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                        />
                                        {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                                    </div>

                                    {/* Email and Phone */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="your@email.com"
                                                className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                                style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                                onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                                onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                            />
                                            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                                        </div>

                                        <div>
                                            <label className="block font-semibold mb-2" style={{ color: colors.accent.primary }}>Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+1 (123) 456-7890"
                                                className="w-full px-4 py-3 border rounded-lg focus:outline-none transition-colors"
                                                style={{ backgroundColor: colors.bg.secondary, borderColor: `${colors.accent.primary}30`, color: colors.text.primary }}
                                                onFocus={(e) => e.target.style.borderColor = colors.accent.primary}
                                                onBlur={(e) => e.target.style.borderColor = `${colors.accent.primary}30`}
                                            />
                                            {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* Price Summary */}
                                {nights > 0 && formData.roomId && (
                                    <div className="border-t pt-6" style={{ borderColor: `${colors.accent.primary}20` }}>
                                        <div className="border rounded-lg p-6" style={{ backgroundColor: `${colors.accent.primary}10`, borderColor: `${colors.accent.primary}30` }}>
                                            <h3 className="text-2xl font-bold mb-4" style={{ color: colors.text.primary }}>Booking Summary</h3>
                                            <div className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                                <div className="flex justify-between">
                                                    <span>Room:</span>
                                                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-black'}`}>
                                                        {allRooms.find(r => r.id === parseInt(formData.roomId))?.name}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Price per night:</span>
                                                    <span className={`font-semibold text-amber-500`}>${pricePerNight}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Number of nights:</span>
                                                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-black'}`}>{nights} {nights === 1 ? 'night' : 'nights'}</span>
                                                </div>
                                                <div className="border-t pt-2 mt-2" style={{ borderColor: `${colors.accent.primary}30` }}></div>
                                                <div className="flex justify-between text-xl">
                                                    <span className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>Total Price:</span>
                                                    <span className={`font-black text-amber-500`}>
                                                        ${total.toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full py-4 font-black rounded-xl text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-r from-amber-400 to-orange-500 text-black"
                                >
                                    Confirm Booking
                                </button>

                                <p className="text-xs text-center" style={{ color: colors.text.muted }}>
                                    No payment required now. Pay at the hotel during check-in.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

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
            
            <LiveChat />
            </div>
        </>
    )
}

export default BookingPage
