import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider')
    }
    return context
}

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('theme')
        return saved ? saved === 'dark' : true // Default to dark
    })

    // Theme-specific colors
    const colors = isDark ? {
        // Dark theme - Gold, Charcoal, Cream
        primary: '#D4AF37',
        secondary: '#C9A86A',
        accent: '#F5E6C8',
        gradient: 'from-amber-500 to-yellow-600',
        text: {
            primary: '#FFFFFF',
            secondary: '#F5E6C8',
            muted: '#C9A86A'
        },
        bg: {
            primary: '#1A1A1A',
            secondary: '#2D2D2D',
            card: '#3C3C3C'
        }
    } : {
        // Light theme - Luxury White + Gold + Charcoal
        primary: '#D4AF37',
        secondary: '#C9A86A',
        accent: '#E8D9B5',
        gradient: 'from-yellow-500 to-amber-600',
        text: {
            primary: '#1A1A1A',
            secondary: '#3C3C3C',
            muted: '#6B6B6B'
        },
        bg: {
            primary: '#FFFFFF',
            secondary: '#FAF7F2',
            card: '#FFFFFF'
        }
    }

    useEffect(() => {
        localStorage.setItem('theme', isDark ? 'dark' : 'light')
        if (isDark) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [isDark])

    const toggleTheme = () => setIsDark(!isDark)

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeContext
