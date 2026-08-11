/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07080A',
          900: '#0B0D10',
          850: '#0F1216',
          800: '#14171C',
          700: '#1B1F26',
          600: '#262B34',
          500: '#3A4150',
        },
        sand: {
          50: '#F7F4EE',
          100: '#EFE9DD',
          200: '#DCD2BE',
        },
        signal: {
          teal: '#2DE1C2',
          violet: '#8B7CFF',
          coral: '#FF7A59',
          amber: '#FFC24B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(139,124,255,0.55)',
        'glow-teal': '0 0 40px -8px rgba(45,225,194,0.5)',
        card: '0 30px 80px -30px rgba(0,0,0,0.8)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-18px) translateX(10px)' },
          '66%': { transform: 'translateY(10px) translateX(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(24px) scale(1.04)' },
        },
        shine: {
          '0%': { transform: 'translateX(-150%) rotate(8deg)' },
          '100%': { transform: 'translateX(150%) rotate(8deg)' },
        },
        borderSpin: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        floatSlow: 'floatSlow 14s ease-in-out infinite',
        shine: 'shine 2.8s ease-in-out infinite',
        borderSpin: 'borderSpin 6s linear infinite',
        marquee: 'marquee 22s linear infinite',
        blink: 'blink 1s step-start infinite',
        pulseSoft: 'pulseSoft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
