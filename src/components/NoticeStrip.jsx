import { NOTICE } from '../constants';

/*
 * Dải cảnh báo 18+ trên cùng.
 *
 * Nền là một mặt tối phẳng, để duy nhất khối men cam bên trái giữ vai trò cảnh
 * báo — nhồi gradient nhiều màu vào một dải cao 34px là quá tải, và làm khối
 * 18+ mất hết trọng lượng. Chữ chạy dùng Barlow Condensed hoa, giãn chữ chặt.
 */
function NoticeStrip() {
  return (
    <div className="ae-grain absolute left-0 right-0 top-0 z-40 flex h-[var(--ae-notice)] items-stretch overflow-hidden bg-cab-950">
      {/* Khối 18+ — cạnh phải vát chéo như một tấm thép cắt máy */}
      <div className="ae-plate-ember z-10 flex shrink-0 items-center px-3.5 [clip-path:polygon(0_0,100%_0,calc(100%-9px)_100%,0_100%)]">
        <span className="ae-label text-[15px] leading-none tracking-[0.02em]">18+</span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-cab-950 to-transparent" />
        <div className="flex h-full animate-marquee-slow items-center whitespace-nowrap">
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="ae-label px-9 text-[12.5px] tracking-[0.07em] text-bone/35">
              {NOTICE}
            </span>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-bone/10" />
    </div>
  );
}

export default NoticeStrip;
