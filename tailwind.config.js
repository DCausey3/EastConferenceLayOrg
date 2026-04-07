/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {},
    },
    plugins: [],

}
module.exports = {
    theme: {
        extend: {
            keyframes: {
                kenburns: {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.12) translateX(-2%)' },
                },
                emerge: {
                    '0%': { opacity: '0', filter: 'blur(24px)', transform: 'scale(1.08)' },
                    '100%': { opacity: '1', filter: 'blur(0)', transform: 'scale(1)' },
                }
            },
            animation: {
                'ken-burns': 'kenburns 22s ease-in-out infinite alternate',
                'emerge': 'emerge 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }
        }
    }
}
