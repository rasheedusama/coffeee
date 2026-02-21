/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "brand-primary": "#FDF5E6", // Cream/Off-white
                "brand-accent": "#A67B5B", // Brown/Caramel
                "brand-text": "#5D4037",   // Dark Brown
                "brand-heading": "#5D4037",
                "brand-body": "#5D4037",
                "brand-footer-bg": "#5D4037",
                "brand-footer-text": "#FDF5E6",
                "glass-white": "rgba(253, 245, 230, 0.8)",
            },
            fontFamily: {
                "sans": ["Montserrat", "sans-serif"],
                "display": ["Playfair Display", "serif"],
            },
            animation: {
                'slow-zoom': 'zoom 20s infinite alternate',
                'fade-in-up': 'fadeInUp 1s ease-out forwards',
                'scroll': 'scroll 40s linear infinite',
            },
            keyframes: {
                zoom: {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.1)' },
                },
                fadeInUp: {
                    '0%': { opacity: 0, transform: 'translateY(20px)' },
                    '100%': { opacity: 1, transform: 'translateY(0)' },
                },
                scroll: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                }
            }
        },
    },
    plugins: [],
}
