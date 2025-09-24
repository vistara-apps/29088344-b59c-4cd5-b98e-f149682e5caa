/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(34, 90%, 50%)',
        accent: 'hsl(220, 70%, 60%)',
        bg: 'hsl(230, 65%, 5%)',
        surface: 'hsl(230, 65%, 10%)',
        text: 'hsl(230, 10%, 95%)',
        muted: 'hsl(230, 65%, 45%)',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'heading': ['1.5rem', { fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75' }],
        'caption': ['0.875rem', { fontWeight: '500' }],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '24px',
      },
      spacing: {
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
      },
      boxShadow: {
        card: '0 4px 30px hsla(0,0%,0%,0.3)',
        overlay: '0 10px 50px hsla(0,0%,0%,0.6)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.42, 0, 0.58, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

