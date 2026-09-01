/*
 * Chi tiết phần cứng dùng chung.
 *
 * Frame chỉ được dựng từ ba nguyên liệu: đinh tán, biển men (class .ae-plate*
 * trong index.css), và ký hiệu vẽ nét. Giới hạn nguyên liệu là cách một bản
 * thiết kế trông có chủ đích. Thành phần mới cũng phải lắp từ đây — mỗi khối
 * tự phát minh một kiểu bo, một kiểu viền, một kiểu phát sáng riêng là cách
 * nhanh nhất để cả frame rã ra thành một mớ widget xếp cạnh nhau.
 */

/* Đinh tán. size tính bằng px. */
export function Rivet({ size = 6, className = '', style }) {
  return (
    <span
      className={`ae-rivet block shrink-0 ${className}`}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    />
  );
}

/*
 * Ba chất liệu biển hiệu là class thuần trong index.css, dùng thẳng:
 *   .ae-plate        men sứ sáng, chữ tối — nhãn quan trọng nhất
 *   .ae-plate-ember  men cam, chữ sáng — cảnh báo / mốc nhấn
 *   .ae-plate-dark   kim loại sơn tối, chữ sáng — nhãn phụ
 */

/*
 * Ký hiệu vẽ nét 1.4px. Cố tình KHÔNG dùng lại bộ icon PNG neon 3D ở cỡ nhỏ:
 * xuống dưới 20px chúng nhoè thành đốm màu, và chính cái vẻ "3D bóng loáng
 * chung chung" của chúng là một phần lý do frame cũ bị nhìn ra là máy làm.
 */
const PATHS = {
  rig: (
    <>
      <rect x="2.6" y="4" width="12.8" height="9" rx="1.4" />
      <path d="M6 16h6M9 13v3" />
    </>
  ),
  fps: (
    <>
      <circle cx="9" cy="9" r="6.2" />
      <path d="M9 5.4V9l2.4 1.6" />
    </>
  ),
  chat: (
    <>
      <path d="M3 5.4A1.8 1.8 0 0 1 4.8 3.6h8.4A1.8 1.8 0 0 1 15 5.4v5.4a1.8 1.8 0 0 1-1.8 1.8H8.1L5 15.2v-2.6h-.2A1.8 1.8 0 0 1 3 10.8V5.4Z" />
    </>
  ),
  trophy: (
    <>
      <path d="M6 3h6v4.1a3 3 0 0 1-6 0V3Z" />
      <path d="M6 4.2H3.7v1.1a2.6 2.6 0 0 0 2.4 2.6M12 4.2h2.3v1.1a2.6 2.6 0 0 1-2.4 2.6" />
      <path d="M9 10.1v2.6M6.4 14.9h5.2" />
    </>
  ),
  gift: (
    <>
      <rect x="3.2" y="7.7" width="11.6" height="7.1" rx="1.1" />
      <rect x="2.4" y="5.1" width="13.2" height="2.6" rx="0.8" />
      <path d="M9 5.1v9.7" />
      <path d="M9 5.1S8.3 2.5 6.7 2.5a1.55 1.55 0 0 0 0 3.1M9 5.1s.7-2.6 2.3-2.6a1.55 1.55 0 0 1 0 3.1" />
    </>
  ),
};

// `rank` (chip thông số) và `trophy` (thanh TOP DONATE) là cùng một hình
PATHS.rank = PATHS.trophy;

export function Glyph({ name, size = 14, className = '' }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
