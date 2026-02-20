import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminLogin() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showForgotPassword, setShowForgotPassword] = useState(false)
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
        setSuccess('')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Get stored password or use default
        const storedPassword = localStorage.getItem('adminPassword') || 'admin123'

        // Simulate API call
        setTimeout(() => {
            if (formData.email === 'admin@akinavic.com' && formData.password === storedPassword) {
                localStorage.setItem('isAdminLoggedIn', 'true')
                navigate('/admin')
            } else {
                setError('Invalid credentials. Please try again.')
                setIsLoading(false)
            }
        }, 1000)
    }

    const handleResetPassword = (e) => {
        e.preventDefault()

        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long')
            return
        }

        if (newPassword !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        // Save new password
        localStorage.setItem('adminPassword', newPassword)
        setSuccess('Password reset successfully! You can now login.')
        setShowForgotPassword(false)
        setNewPassword('')
        setConfirmPassword('')
        setError('')
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob-slow"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-md w-full bg-slate-900/80 backdrop-blur-md border border-amber-400/20 rounded-2xl p-8 shadow-2xl relative z-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-2">AKINAVIC</h1>
                    <p className="text-gray-400">{showForgotPassword ? 'Reset Password' : 'Admin Portal Access'}</p>
                </div>

                {!showForgotPassword ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-amber-300 font-semibold mb-2 text-sm">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                                placeholder="admin@akinavic.com"
                            />
                        </div>
                        <div>
                            <label className="block text-amber-300 font-semibold mb-2 text-sm">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 pr-12 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-400 transition-colors"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {success && (
                            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm text-center">
                                {success}
                            </div>
                        )}

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                        >
                            {isLoading ? (
                                <svg className="animate-spin h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                'Login to Dashboard'
                            )}
                        </button>

                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => setShowForgotPassword(true)}
                                className="text-amber-400 hover:text-amber-300 text-sm transition-colors"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword} className="space-y-6">
                        <div>
                            <label className="block text-amber-300 font-semibold mb-2 text-sm">New Password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                                placeholder="Enter new password (min 6 characters)"
                            />
                        </div>
                        <div>
                            <label className="block text-amber-300 font-semibold mb-2 text-sm">Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-amber-400 transition-colors"
                                placeholder="Confirm new password"
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-xl hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 hover:scale-[1.02]"
                        >
                            Reset Password
                        </button>

                        <div className="text-center">
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForgotPassword(false)
                                    setError('')
                                    setNewPassword('')
                                    setConfirmPassword('')
                                }}
                                className="text-gray-400 hover:text-amber-400 text-sm transition-colors"
                            >
                                ← Back to Login
                            </button>
                        </div>
                    </form>
                )}

                <div className="mt-6 text-center">
                    <button onClick={() => navigate('/')} className="text-gray-500 hover:text-amber-400 text-sm transition-colors">
                        ← Back to Home
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes blob-slow {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                .animate-blob-slow {
                    animation: blob-slow 10s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}

export default AdminLogin
