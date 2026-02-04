/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#1a365d', // Navy Blue
                    dark: '#0f224a',
                },
                accent: {
                    DEFAULT: '#c5a059', // Gold
                    hover: '#b08d4b',
                }
            }
        },
    },
    plugins: [],
}
