// Application constants
export const APP_NAME = 'BYN Stream Frame';
export const APP_VERSION = '4.0.0';

// Kích thước gốc của frame overlay (OBS Browser Source)
export const FRAME = {
  WIDTH: 1920,
  HEIGHT: 1080,
  ASPECT: '16 / 9',
};

// Thông tin kênh
export const CHANNEL = {
  NAME: 'BYN',
  KICKER: 'WELCOME TO',
  TAGLINE: 'Newbie Live',
  FACE: '/byn-face.png',
  ART: '/byn-art.jpg',
};

// Social hiển thị trên thanh deck
export const SOCIALS = [
  { id: 'facebook', label: 'Phan Dat', color: '#1877F2' },
  { id: 'instagram', label: 'Phan Dat', color: '#E1306C' },
  { id: 'youtube', label: 'Byn', color: '#FF0000' },
];

// Khối donate góc phải thanh deck
export const DONATE = {
  BANK: 'VPBank',
  ACCOUNT_NAME: 'BYN',
  QR: '/byn-qr.png',
  BADGES: ['VietQR', 'NAPAS 24/7'],
};

// Chú thích nhỏ dưới khối donate
export const DONATE_NOTE = 'Quét mã để ủng hộ stream';

// Dòng cảnh báo chạy trên cùng frame
export const NOTICE =
  '18+ • NỘI DUNG DÀNH CHO NGƯỜI TRÊN 18 TUỔI • STREAM CÓ THỂ CÓ NGÔN NGỮ KHÔNG PHÙ HỢP VỚI TRẺ NHỎ • CẢM ƠN MỌI NGƯỜI ĐÃ GHÉ QUA ♥ • CHÚC ANH EM XEM STREAM VUI VẺ';

// Số người xem hiển thị trên header chatbox
export const VIEWER_COUNT = 128;

// Câu thoại của mascot ở thanh deck
export const MASCOT_LINE = 'Drop a follow for more!';

// Nhãn tab men treo dưới cạnh trên khung hình
export const STAGE_PLATE = 'GAME ON';

// Đèn góc trên-trái khung hình
export const ON_AIR = 'ON AIR';

/*
 * Chữ khắc dọc trên thanh bezel trái.
 * Máy móc thật luôn có một dòng số hiệu in ở rìa vỏ — chi tiết vô nghĩa về mặt
 * thông tin nhưng là thứ mắt dùng để kết luận "cái này có thật".
 */
export const BEZEL_STAMP = 'BYN ARCADE · MDL-1920 · MADE IN VN';

// Ba chip thông số dưới thanh deck. `key` trỏ tới ký hiệu vẽ nét trong Hardware.jsx
export const SPEC_CHIPS = [
  { key: 'rig', label: 'PC Gaming' },
  { key: 'rank', label: 'Rank Challenge' },
  { key: 'fps', label: '144 FPS' },
];

/*
 * Độ nghiêng của đồ treo quanh khung.
 * Đồ vật thật không bao giờ nằm thẳng tắp — mỗi món lệch một góc khác nhau là
 * chi tiết chống lại cảm giác "do máy xếp".
 */
export const TRINKETS = {
  LEFT_TILT: -4,
  RIGHT_TILT: 3,
};

/*
 * Ảnh PNG trong public/.
 *
 * Frame chỉ dùng ba món cỡ lớn (DEN_ONG_SAO, MAT_TRANG, MAY_BAY) làm đồ treo
 * trang trí. Các icon còn lại giữ ở đây để dùng lại khi cần — nhưng ở cỡ nhãn
 * dưới 20px chúng nhoè thành đốm màu, chỗ đó nên dùng <Glyph> vẽ nét.
 */
export const ICONS = {
  // Đang dùng
  DEN_ONG_SAO: '/icon_den_ong_sao.png',
  MAT_TRANG: '/icon_mat_trang.png',
  MAY_BAY: '/icon_may_bay.png',
  // Có sẵn, chưa dùng
  DEN_LONG: '/icon_den_long.png',
  DRAGON: '/icon_dragon_chibi.png',
  CHAT: '/icon_chat.png',
  DONATE: '/icon_donate.png',
  GAMEPAD: '/icon_gamepad_final.png',
  HEADPHONE: '/icon_headphone.png',
  KEYBOARD: '/icon_keyboard.png',
  LIVE: '/icon_live.png',
  TROPHY: '/icon_trophy.png',
  GIFT: '/icon_gift.png',
  BELL: '/icon_bell.png',
  MIC: '/icon_mic.png',
  WEBCAM: '/icon_webcam.png',
};
