/** @type {import('tailwindcss').Config} */

/*
 * Bảng màu "Arcade Ember".
 *
 * Nguyên tắc: KHÔNG có màu neon bão hoà. Nền là dải xanh petrol tối (analogous,
 * cùng gốc màu) — mắt đọc ra "vật liệu sơn" chứ không phải "màn hình phát
 * sáng". Chỉ đúng MỘT màu nhấn nóng (ember) + một màu kim loại (gold) cho tiền
 * và hạng. Bone là màu men sứ, dành riêng cho nhãn quan trọng.
 *
 * Trước khi thêm màu mới, đọc DESIGN.md — màu nhấn là ngân sách, không phải
 * bảng chọn.
 */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cab: {
          950: '#0A1214', // sâu nhất — nền trang, đáy hốc
          900: '#0E1B1E', // mặt tủ
          850: '#112226', // panel nổi
          800: '#16292E', // bezel
          700: '#1E3A40', // cạnh vát sáng
          600: '#2A4A51', // hairline
        },
        bone: {
          DEFAULT: '#F4EFE4',
          100: '#FBF7EE',
          200: '#F4EFE4',
          300: '#DED6C6',
          500: '#AFA694',
          700: '#7E7768',
        },
        ember: {
          DEFAULT: '#E4572E',
          400: '#F2794F',
          600: '#BE4020',
        },
        gold: {
          DEFAULT: '#E8B84B',
          600: '#C4952B',
        },
        sage: {
          DEFAULT: '#7FB19B',
          600: '#4F7E6B',
        },
        ink: '#08100F',

        // Ngoại lệ duy nhất ngoài bảng màu: màu thương hiệu social,
        // và chỉ được dùng trên đúng cái nắp tròn 32px.
        social: {
          fb: '#1877F2',
          ig: '#E1306C',
          yt: '#FF0000',
        },
      },
      fontFamily: {
        // grotesque nặng cho wordmark
        heavy: ['"Archivo Black"', 'Impact', 'sans-serif'],
        // condensed cho nhãn kiểu broadcast
        cond: ['"Barlow Condensed"', '"Arial Narrow"', 'sans-serif'],
        // mono cho số liệu / ticker
        plex: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-slow': 'marquee 46s linear infinite',
        // Biên độ cố tình nhỏ — chuyển động càng kín đáo càng giống thật
        lamp: 'lampPulse 2.6s ease-in-out infinite',
        hang: 'hang 6s ease-in-out infinite',
        'hang-slow': 'hang 8.5s ease-in-out infinite',
        hover: 'hoverY 7s ease-in-out infinite',
      },
      keyframes: {
        // Danh sách donor nhân 3 lần nên -33.333% là một vòng lặp liền mạch
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
        // Đèn ON AIR: sáng đều, chỉ nhấp nháy rất nhẹ như bóng dây tóc
        lampPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.82' },
        },
        // Đồ treo đung đưa — 3.5° thôi, quá đà là lộ ngay
        hang: {
          '0%, 100%': { transform: 'rotate(-3.5deg)' },
          '50%': { transform: 'rotate(3.5deg)' },
        },
        hoverY: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(14px, -9px)' },
        },
      },
    },
  },
  plugins: [],
};
