import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function ConfirmationPage() {
    const navigate = useNavigate()
    const [booking, setBooking] = useState(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Get booking from localStorage
        const currentBooking = localStorage.getItem('currentBooking')

        if (currentBooking) {
            setBooking(JSON.parse(currentBooking))
            setIsVisible(true)
        } else {
            // If no booking found, redirect to booking page
            navigate('/booking')
        }
    }, [navigate])

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    if (!booking) {
        return null
    }

    return (
        <>
            {/* Fixed Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-amber-400/10">
                <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
                    <div
                        onClick={() => navigate('/')}
                        className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                    >
                        AKINAVIC
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                        Back to Home
                    </button>
                </div>
            </header>

            <div className="min-h-screen bg-slate-950 pt-24">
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

            {/* Confirmation Content */}
            <section className="relative z-10 py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        {/* Success Icon */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full mb-6 animate-bounce-slow">
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                                </svg>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black text-white mb-4">Booking Confirmed!</h1>
                            <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full mx-auto"></div>
                            <p className="text-gray-300 mt-4 text-lg">Your reservation has been successfully confirmed</p>
                        </div>

                        {/* Booking Details Card */}
                        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-amber-400/20 rounded-2xl p-8 mb-6">
                            {/* Booking ID */}
                            <div className="text-center mb-8 pb-6 border-b border-amber-400/20">
                                <p className="text-gray-400 text-sm mb-2">Booking Reference</p>
                                <p className="text-3xl font-black bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent">
                                    {booking.bookingId}
                                </p>
                            </div>

                            {/* Guest Information */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                    </svg>
                                    Guest Information
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Full Name</p>
                                        <p className="text-white font-semibold">{booking.name}</p>
                                    </div>
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Email</p>
                                        <p className="text-white font-semibold">{booking.email}</p>
                                    </div>
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Phone</p>
                                        <p className="text-white font-semibold">{booking.phone}</p>
                                    </div>
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Number of Guests</p>
                                        <p className="text-white font-semibold">{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Room Information */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                                    </svg>
                                    Room Details
                                </h2>
                                <div className="bg-slate-700/30 rounded-lg p-4">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="text-2xl font-bold text-white mb-1">{booking.roomName}</p>
                                            <span className="inline-block bg-amber-400 text-slate-900 px-3 py-1 rounded-full font-bold text-xs">
                                                {booking.roomCategory}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Stay Information */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                                    <svg className="w-6 h-6 mr-2 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                    </svg>
                                    Stay Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Check-in</p>
                                        <p className="text-white font-semibold">{formatDate(booking.checkIn)}</p>
                                    </div>
                                    <div className="bg-slate-700/30 rounded-lg p-4">
                                        <p className="text-gray-400 text-sm mb-1">Check-out</p>
                                        <p className="text-white font-semibold">{formatDate(booking.checkOut)}</p>
                                    </div>
                                </div>
                                <div className="bg-slate-700/30 rounded-lg p-4 mt-4">
                                    <p className="text-gray-400 text-sm mb-1">Total Duration</p>
                                    <p className="text-xl font-bold text-amber-400">{booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'}</p>
                                </div>
                            </div>

                            {/* Price Breakdown */}
                            <div className="bg-amber-400/10 border border-amber-400/30 rounded-lg p-6">
                                <h2 className="text-2xl font-bold text-white mb-4">Payment Summary</h2>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-gray-300">
                                        <span>Price per night:</span>
                                        <span className="text-white font-semibold">${booking.pricePerNight}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-300">
                                        <span>Number of nights:</span>
                                        <span className="text-white font-semibold">{booking.nights} {booking.nights === 1 ? 'night' : 'nights'}</span>
                                    </div>
                                    <div className="border-t border-amber-400/30 pt-3 mt-3"></div>
                                    <div className="flex justify-between text-2xl">
                                        <span className="font-bold text-white">Total Amount:</span>
                                        <span className="font-black text-transparent bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text">
                                            ${booking.totalPrice.toLocaleString()}
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-amber-400/20">
                                    <p className="text-sm text-gray-400">
                                        💳 Payment will be collected at the hotel during check-in
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button
                                onClick={() => window.print()}
                                className="py-4 border-2 border-amber-400 text-amber-300 font-bold rounded-xl hover:bg-amber-400/10 transition-all duration-300 hover:scale-105"
                            >
                                Print Confirmation
                            </button>
                            <button
                                onClick={() => navigate('/rooms')}
                                className="py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-black rounded-xl hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105"
                            >
                                Book Another Room
                            </button>
                        </div>

                        {/* Additional Info */}
                        <div className="mt-8 text-center">
                            <p className="text-gray-400 text-sm">
                                A confirmation email has been sent to <span className="text-amber-400 font-semibold">{booking.email}</span>
                            </p>
                            <p className="text-gray-400 text-sm mt-2">
                                Please save your booking reference: <span className="text-white font-bold">{booking.bookingId}</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
        @keyframes blob-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(50px, -60px) scale(1.1); }
          66% { transform: translate(-40px, 30px) scale(0.9); }
        }

        .animate-blob-slow {
          animation: blob-slow 8s ease-in-out infinite;
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        @media print {
          header, button {
            display: none;
          }
        }
      `}</style>
            </div>
        </>
    )
}

export default ConfirmationPage
