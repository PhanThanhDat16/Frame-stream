import { Rivet } from './Hardware';
import { BEZEL_STAMP } from '../constants';

/*
 * Khung hình chính — dựng như một hốc màn hình khoét vào mặt tủ, không phải
 * như một cái viền vẽ quanh vùng trống.
 *
 * Cấu tạo từ ngoài vào: khối bezel dày 15px có vát cạnh → một đường gioăng
 * mảnh → lòng màn hình đen, lõm xuống bằng bóng đổ ngược sáng.
 *
 * Đừng rút gọn thành một đường border mảnh có màu: khung không bề dày thì mắt
 * đọc ra "hình chữ nhật có viền phát sáng" chứ không đọc ra "cái khung". Bốn
 * góc dùng chung một màu và một kiểu — bracket mỗi góc một màu là trang trí
 * không có lý do vật lý.
 */
function ScreenWell() {
  return (
    <div className="absolute bottom-[var(--ae-deck)] left-[var(--ae-gutter)] right-[var(--ae-stage-right)] top-[var(--ae-stage-top)] z-10">
      {/* Khối bezel */}
      <div className="ae-bezel ae-grain absolute inset-0 overflow-hidden rounded-[var(--ae-r-out)]" />

      {/* Gioăng: đường tối sát mép trong bezel, tách khối kim loại khỏi màn hình */}
      <div
        className="pointer-events-none absolute rounded-[calc(var(--ae-r-in)+2px)] border border-black/70 shadow-[0_1px_0_rgba(212,232,236,0.09)]"
        style={{ inset: 'calc(var(--ae-bezel) - 2px)' }}
      />

      {/* Lòng màn hình — để đen tuyệt đối vì video sẽ đè lên đây trong OBS */}
      <div
        className="absolute overflow-hidden rounded-[var(--ae-r-in)] bg-black"
        style={{ inset: 'var(--ae-bezel)' }}
      >
        <Placeholder />
        {/* Bóng lõm vẽ đè lên trên cùng, nếu không nội dung sẽ che mất */}
        <div className="ae-recess pointer-events-none absolute inset-0 rounded-[var(--ae-r-in)]" />
      </div>

      {/* Đinh tán: 2 con trên thanh bezel trên, 2 con dưới, thụt vào 26px */}
      <Rivet size={6} className="absolute left-[26px]" style={{ top: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute right-[26px]" style={{ top: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute left-[26px]" style={{ bottom: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute right-[26px]" style={{ bottom: 'calc(var(--ae-bezel)/2 - 3px)' }} />

      {/* Số hiệu in dọc trên thanh bezel trái */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 flex -translate-y-1/2 justify-center"
        style={{ width: 'var(--ae-bezel)' }}
      >
        <span
          className="ae-meta text-[7.5px] uppercase text-bone/20"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {BEZEL_STAMP}
        </span>
      </div>
    </div>
  );
}

/* Dấu canh khung lúc preview — mờ hẳn để không lẫn với nội dung stream */
function Placeholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 opacity-[0.13]">
        <svg viewBox="0 0 40 30" fill="none" className="h-10 w-[52px] text-bone">
          <path d="M1 5.5h38M1 24.5h38" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
          <rect x="1" y="1" width="38" height="28" rx="2" stroke="currentColor" strokeWidth="1.1" />
          <path d="M20 11.5v7M16.5 15h7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
        <span className="ae-label text-[12px] tracking-[0.14em] text-bone">Nguồn video · 1920 × 1080</span>
      </div>
    </div>
  );
}

export default ScreenWell;
