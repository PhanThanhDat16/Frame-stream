// Application constants
export const APP_NAME = 'BYN Stream Frame';
export const APP_VERSION = '3.0.0';

// Kích thước gốc của frame overlay (OBS Browser Source)
export const FRAME = {
  WIDTH: 1920,
  HEIGHT: 1080,
  ASPECT: '16 / 9',
};

// Neon palette — dùng lại trong tailwind.config.js
export const NEON = {
  CYAN: '#00F0FF',
  VIOLET: '#9D00FF',
  ORANGE: '#FF7A00',
  GREEN: '#00FF88',
  LIME: '#C8FF00',
  PINK: '#FF4D9E',
};

// Thông tin kênh
export const CHANNEL = {
  NAME: 'BYN',
  KICKER: 'WELCOME TO',
  TAGLINE: 'Newbie Live',
  FACE: '/byn-face.png',
  ART: '/byn-art.jpg',
};

// Social hiển thị trên bottom bar
export const SOCIALS = [
  { id: 'facebook', label: 'Phan Dat', color: '#1877F2' },
  { id: 'instagram', label: 'Phan Dat', color: '#E1306C' },
  { id: 'youtube', label: 'Byn', color: '#FF0000' },
];

// Thông tin donate góc phải bottom bar
export const DONATE = {
  BANK: 'VPBank',
  ACCOUNT_NAME: 'BYN',
  QR: '/byn-qr.png',
  BADGES: ['VietQR', 'NAPAS 24/7'],
};

// Dòng cảnh báo chạy trên cùng frame
export const NOTICE =
  '18+ • NỘI DUNG DÀNH CHO NGƯỜI TRÊN 18 TUỔI • STREAM CÓ THỂ CÓ NGÔN NGỮ KHÔNG PHÙ HỢP VỚI TRẺ NHỎ • CẢM ƠN MỌI NGƯỜI ĐÃ GHÉ QUA ♥ • CHÚC ANH EM XEM STREAM VUI VẺ';

// Icon neon 3D người dùng cung cấp (đặt trong public/)
export const ICONS = {
  CHAT: '/icon_chat.png',
  DONATE: '/icon_donate.png',
  GAMEPAD: '/icon_gamepad_final.png',
  HEADPHONE: '/icon_headphone.png',
  KEYBOARD: '/icon_keyboard.png',
  LIVE: '/icon_live.png',
  // Icon trang trí treo quanh khung live
  DEN_ONG_SAO: '/icon_den_ong_sao.png',
  DEN_LONG: '/icon_den_long.png',
  DRAGON: '/icon_dragon_chibi.png',
  MAY_BAY: '/icon_may_bay.png',
  MAT_TRANG: '/icon_mat_trang.png',
};

// Tag hiển thị dưới bottom bar, mỗi tag kèm một icon neon
export const TECH_TAGS = [
  { icon: ICONS.GAMEPAD, label: 'PC Gaming' },
  { icon: ICONS.KEYBOARD, label: 'Rank Challenge' },
  { icon: ICONS.HEADPHONE, label: '144FPS' },
];

// Nhãn trên tab gắn vào cạnh dưới khung live.
// Để chung chung vì stream nhiều game khác nhau, không cố định một tên game.
export const STAGE_TAG = 'GAME ON';

// Câu thoại của mascot ở bottom bar
export const MASCOT_LINE = 'vào game thôi anh em ơi!';

// Số người xem hiển thị trong chatbox
export const VIEWER_COUNT = 128;

// Badge của người chat
export const CHAT_BADGES = {
  MOD: 'MOD',
  VIP: 'VIP',
  SUB: 'SUB',
};
