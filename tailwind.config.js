/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f7ff',
                    100: '#e0effe',
                    200: '#bae0fd',
                    300: '#7cc7fb',
                    400: '#38abf8',
                    500: '#0e91e9',
                    600: '#0274c7',
                    700: '#035ca1',
                    800: '#074e85',
                    900: '#0c426e',
                },
                accent: {
                    50: '#fdf2f2',
                    100: '#fbe4e4',
                    200: '#f7cfcf',
                    300: '#f1adad',
                    400: '#e87c7c',
                    500: '#db5353',
                    600: '#c53838',
                    700: '#a52c2c',
                    800: '#892727',
                    900: '#722525',
                },
                navy: {
                    50: '#f4f5f7',
                    100: '#e9ebef',
                    200: '#c8cbd6',
                    300: '#a6abbd',
                    400: '#646c8b',
                    500: '#212d59',
                    600: '#1e2950',
                    700: '#192243',
                    800: '#141b35',
                    900: '#10162c',
                    950: '#0a0e1e',
                }
            },
            fontFamily: {
                sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
            },
            animation: {
                'gradient-x': 'gradient-x 15s ease infinite',
                'gradient-y': 'gradient-y 15s ease infinite',
                'gradient-xy': 'gradient-xy 15s ease infinite',
                'float': 'float 6s ease-in-out infinite',
                'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                'gradient-y': {
                    '0%, 100%': { 'background-size': '400% 400%', 'background-position': 'center top' },
                    '50%': { 'background-size': '200% 200%', 'background-position': 'center center' }
                },
                'gradient-x': {
                    '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
                    '50%': { 'background-size': '200% 200%', 'background-position': 'right center' }
                },
                'gradient-xy': {
                    '0%, 100%': { 'background-size': '400% 400%', 'background-position': 'left center' },
                    '50%': { 'background-size': '200% 200%', 'background-position': 'right center' }
                },
                'float': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'pulse-soft': {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' },
                }
            },
            boxShadow: {
                'premium': '0 20px 50px -12px rgba(0, 0, 0, 0.1)',
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
            }
        },
    },
    plugins: [],
}
