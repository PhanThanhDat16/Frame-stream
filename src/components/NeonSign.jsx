/*
 * Viền LED RGB chạy vòng quanh nội dung.
 *
 * Cách làm: một hình vuông to phủ conic-gradient đủ 7 màu đặt dưới, cho nó
 * xoay tròn; lớp nội dung nền đen đè lên trên và chừa 2px -> phần gradient lòi
 * ra đúng viền, xoay thành hiệu ứng LED chạy. Thêm một bản blur phía sau cho
 * ra ánh hắt của đèn LED thật.
 *
 * Gradient để ở inline style chứ không phải class: Tailwind chỉ sinh CSS cho
 * tên class có thật trong source, class ghép từ biến sẽ không được sinh ra.
 */
const RGB_GRADIENT = {
  backgroundImage:
    'conic-gradient(from 0deg, #00F0FF, #00FF88, #C8FF00, #FF7A00, #FF4D9E, #9D00FF, #00F0FF)',
};

function NeonSign({ children, className = '' }) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Ánh hắt LED ra xung quanh */}
      <div className="pointer-events-none absolute -inset-[7px] overflow-hidden rounded-[20px] opacity-75 blur-[11px]">
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[230%] animate-rgb-border"
          style={RGB_GRADIENT}
        />
      </div>

      {/* Viền LED chạy */}
      <div className="relative overflow-hidden rounded-[14px] p-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.6)]">
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[230%] animate-rgb-border"
          style={RGB_GRADIENT}
        />
        <div className="relative rounded-[12px] bg-[linear-gradient(160deg,rgba(6,10,16,0.96),rgba(2,4,8,0.99))] px-4 py-1.5">
          {children}
        </div>
      </div>
    </div>
  );
}

export default NeonSign;
