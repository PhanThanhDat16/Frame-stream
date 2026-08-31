/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Neon accents của frame BYN
        neon: {
          cyan: '#00F0FF',
          violet: '#9D00FF',
          orange: '#FF7A00',
          green: '#00FF88',
          lime: '#C8FF00',
          pink: '#FF4D9E',
        },
        // Nền tối của trang và các panel bên trong frame
        frame: {
          page: '#06080c',
          stage: '#0a0e13',
          chat: '#0e1218',
          'chat-head': '#151a23',
        },
        // Màu thương hiệu của social icon
        social: {
          fb: '#1877F2',
          ig: '#E1306C',
          yt: '#FF0000',
        },
      },
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-slow': 'marquee 46s linear infinite',
        blink: 'blink 1s steps(2, end) infinite',
        breathe: 'neonBreathe 3.2s ease-in-out infinite',
        floaty: 'floatY 5s ease-in-out infinite',
        'rgb-border': 'rgbSpin 4s linear infinite',
        sway: 'sway 4.5s ease-in-out infinite',
        'sway-slow': 'sway 6.5s ease-in-out infinite',
        bob: 'bob 5s ease-in-out infinite',
        drift: 'drift 8s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        neonBreathe: {
          '0%, 100%': { opacity: '0.75' },
          '50%': { opacity: '1' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        rgbSpin: {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        // Đồ treo lắc qua lại quanh điểm treo (dùng kèm origin-top)
        sway: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
        // Nhân vật nhún lên xuống kèm nghiêng nhẹ
        bob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        // Máy bay trôi chéo qua lại
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(-3deg)' },
          '50%': { transform: 'translate(22px, -12px) rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};
