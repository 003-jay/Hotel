import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import BrandLogo from './components/BrandLogo'
import { trackUserActivity } from './utils/userTracking'

function LoginPage() {
    const navigate = useNavigate()
    const { isDark } = useTheme()
    const [isLogin, setIsLogin] = useState(true)
    const [showForgotPassword, setShowForgotPassword] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        phone: '',
        gender: ''
    })

    const handleInputChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleLogin = (e) => {
        e.preventDefault()
        if (!formData.email || !formData.password) {
            alert('Please fill in all fields')
            return
        }
        
        // Get all registered users
        const allUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
        
        // Find user with matching email and password
        const user = allUsers.find(u => u.email === formData.email && u.password === formData.password)
        
        if (!user) {
            alert('Invalid email or password.\n\nIf you created your account before, please sign up again as we updated the security system.')
            return
        }
        
        // Login successful
        localStorage.setItem('isUserLoggedIn', 'true')
        localStorage.setItem('userEmail', user.email)
        localStorage.setItem('userData', JSON.stringify(user))
        localStorage.setItem('userType', 'registered')
        trackUserActivity('user_login', { email: user.email, name: `${user.firstName} ${user.lastName}` })
        alert(`Welcome back, ${user.firstName}!`)
        navigate('/home')
    }

    const validatePassword = (password) => {
        const hasUpperCase = /[A-Z]/.test(password)
        const hasNumber = /\d/.test(password)
        const hasSpecialChar = /[@#$%^&*!]/.test(password)
        const isLongEnough = password.length >= 8
        
        return {
            isValid: hasUpperCase && hasNumber && hasSpecialChar && isLongEnough,
            errors: {
                upperCase: !hasUpperCase,
                number: !hasNumber,
                specialChar: !hasSpecialChar,
                length: !isLongEnough
            }
        }
    }

    const handleSignup = (e) => {
        e.preventDefault()
        if (!formData.email || !formData.password || !formData.firstName || !formData.lastName || !formData.gender) {
            alert('Please fill in all required fields')
            return
        }
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match')
            return
        }
        
        const passwordValidation = validatePassword(formData.password)
        if (!passwordValidation.isValid) {
            let errorMsg = 'Password must contain:\n'
            if (passwordValidation.errors.length) errorMsg += '• At least 8 characters\n'
            if (passwordValidation.errors.upperCase) errorMsg += '• At least 1 uppercase letter\n'
            if (passwordValidation.errors.number) errorMsg += '• At least 1 number\n'
            if (passwordValidation.errors.specialChar) errorMsg += '• At least 1 special character (@#$%^&*!)\n'
            alert(errorMsg)
            return
        }
        
        const allUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
        if (allUsers.some(u => u.email === formData.email)) {
            alert('This email is already registered. Please login instead.')
            return
        }
        
        const userData = {
            email: formData.email,
            password: formData.password,
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            gender: formData.gender,
            joinDate: new Date().toISOString(),
            id: `USER${Date.now()}`
        }
        
        allUsers.push(userData)
        localStorage.setItem('registeredUsers', JSON.stringify(allUsers))
        
        trackUserActivity('user_signup', { email: userData.email, name: `${userData.firstName} ${userData.lastName}` })
        
        const emailNotification = {
            to: formData.email,
            subject: 'Welcome to AKINAVIC Hotel!',
            message: `Dear ${formData.firstName}, Thank you for creating an account. Your account has been successfully created.`,
            timestamp: new Date().toISOString()
        }
        const emailNotifications = JSON.parse(localStorage.getItem('emailNotifications') || '[]')
        emailNotifications.push(emailNotification)
        localStorage.setItem('emailNotifications', JSON.stringify(emailNotifications))
        
        localStorage.setItem('userData', JSON.stringify(userData))
        localStorage.setItem('isUserLoggedIn', 'true')
        localStorage.setItem('userEmail', formData.email)
        localStorage.setItem('userType', 'registered')
        alert(`Welcome ${formData.firstName}!\n\nYour account has been created successfully.\n\nA confirmation email has been sent to ${formData.email}`)
        navigate('/home')
    }

    const handleForgotPassword = (e) => {
        e.preventDefault()
        if (!formData.email) {
            alert('Please enter your email address')
            return
        }
        alert('Password reset link sent to your email!')
        setShowForgotPassword(false)
    }

    return (
        <div className={`min-h-screen flex items-center justify-center p-4 ${
            isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-blue-50 via-white to-violet-50'
        }`}>
            <div className={`w-full max-w-md rounded-2xl shadow-2xl overflow-hidden ${
                isDark ? 'bg-slate-800 border border-slate-700' : 'bg-white border border-blue-200'
            }`}>
                {/* Header */}
                <div className={`p-8 text-center ${
                    isDark ? 'bg-slate-900' : 'bg-gradient-to-r from-blue-500 to-indigo-600'
                }`}>
                    <BrandLogo size="small" />
                    <h1 className="text-2xl font-bold text-white mt-4">
                        {showForgotPassword ? 'Reset Password' : isLogin ? 'Welcome Back' : 'Create Account'}
                    </h1>
                    <p className="text-blue-100 mt-2">
                        {showForgotPassword ? 'Enter your email to reset password' : 
                         isLogin ? 'Sign in to your account' : 'Join our luxury hotel experience'}
                    </p>
                </div>

                {/* Form */}
                <div className="p-8">
                    {showForgotPassword ? (
                        <form onSubmit={handleForgotPassword} className="space-y-6">
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Enter your email"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all"
                            >
                                Send Reset Link
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowForgotPassword(false)}
                                className={`w-full text-center ${isDark ? 'text-amber-400' : 'text-blue-600'} hover:underline`}
                            >
                                Back to Login
                            </button>
                        </form>
                    ) : isLogin ? (
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Enter your password"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-indigo-700 transition-all"
                            >
                                Sign In
                            </button>
                            <div className="text-center space-y-2">
                                <button
                                    type="button"
                                    onClick={() => setShowForgotPassword(true)}
                                    className={`${isDark ? 'text-amber-400' : 'text-blue-600'} hover:underline text-sm`}
                                >
                                    Forgot Password?
                                </button>
                                <div className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                                    Don't have an account?{' '}
                                    <button
                                        type="button"
                                        onClick={() => setIsLogin(false)}
                                        className={`${isDark ? 'text-amber-400' : 'text-blue-600'} hover:underline font-semibold`}
                                    >
                                        Sign Up
                                    </button>
                                </div>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={`block text-sm font-semibold mb-2 ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                        }`}
                                        placeholder="First name"
                                    />
                                </div>
                                <div>
                                    <label className={`block text-sm font-semibold mb-2 ${
                                        isDark ? 'text-gray-300' : 'text-gray-700'
                                    }`}>Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className={`w-full p-3 rounded-xl border transition-all ${
                                            isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                        }`}
                                        placeholder="Last name"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Phone number (optional)"
                                />
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Gender *</label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                    <option value="Prefer not to say">Prefer not to say</option>
                                </select>
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Create password"
                                />
                            </div>
                            <div>
                                <label className={`block text-sm font-semibold mb-2 ${
                                    isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}>Confirm Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    className={`w-full p-3 rounded-xl border transition-all ${
                                        isDark ? 'bg-slate-700 text-white border-slate-600 focus:border-amber-400' : 'bg-gray-50 text-gray-900 border-gray-300 focus:border-blue-500'
                                    }`}
                                    placeholder="Confirm password"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all"
                            >
                                Create Account
                            </button>
                            <div className={`text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                Already have an account?{' '}
                                <button
                                    type="button"
                                    onClick={() => setIsLogin(true)}
                                    className={`${isDark ? 'text-amber-400' : 'text-blue-600'} hover:underline font-semibold`}
                                >
                                    Sign In
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* Footer */}
                <div className={`p-4 text-center text-xs ${
                    isDark ? 'bg-slate-900 text-gray-400' : 'bg-gray-50 text-gray-500'
                }`}>
                    <button
                        onClick={() => navigate('/home')}
                        className={`${isDark ? 'text-amber-400' : 'text-blue-600'} hover:underline`}
                    >
                        Continue as Guest
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LoginPage