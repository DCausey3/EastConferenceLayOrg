import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {

                colors: {
                    primary: "#1B365D",
                    gold: "#D4AF37",
                    navy: {
                        900: "#0b1f3b",
                        800: "#102a4c",
                    },
                },

            keyframes: {
                kenburns: {
                    '0%': {
                        transform: 'scale(1)',
                    },
                    '100%': {
                        transform: 'scale(1.12) translateX(-2%)',
                    },
                },
                emerge: {
                    '0%': {
                        opacity: '0',
                        filter: 'blur(24px)',
                        transform: 'scale(1.08)',
                    },
                    '100%': {
                        opacity: '1',
                        filter: 'blur(0)',
                        transform: 'scale(1)',
                    },
                },
            },
            animation: {
                'ken-burns':
                    'kenburns 22s ease-in-out infinite alternate',
                emerge:
                    'emerge 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            },
        },
    },
    plugins: [],
};

export default config;