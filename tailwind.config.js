/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            animation: {
                'blob-slow': 'blob-slow 8s ease-in-out infinite',
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
            },
            keyframes: {
                'blob-slow': {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '33%': { transform: 'translate(50px, -60px) scale(1.1)' },
                    '66%': { transform: 'translate(-40px, 30px) scale(0.9)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                bounceGentle: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
            colors: {
                primary: {
                    50: '#fef7ed',
                    100: '#fdedd3',
                    200: '#fbd6a5',
                    300: '#f8b76d',
                    400: '#f59e0b',
                    500: '#d97706',
                    600: '#c2410c',
                    700: '#9a3412',
                    800: '#7c2d12',
                    900: '#451a03',
                },
            },
        },
    },
    plugins: [],
}
