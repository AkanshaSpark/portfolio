/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        ink: '#050608',
        panel: 'rgba(255,255,255,0.065)',
        line: 'rgba(255,255,255,0.14)',
        pearl: '#f7f4ee',
        mint: '#73fbd3',
        coral: '#ff7a66',
        cyber: '#8ab4ff',
      },
      boxShadow: {
        glow: '0 0 80px rgba(115,251,211,0.18)',
        card: '0 28px 90px rgba(0,0,0,0.36)',
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at 18% 20%, rgba(115,251,211,.22), transparent 28%), radial-gradient(circle at 72% 12%, rgba(255,122,102,.18), transparent 24%), radial-gradient(circle at 50% 82%, rgba(138,180,255,.16), transparent 30%)',
      },
    },
  },
  plugins: [],
};
