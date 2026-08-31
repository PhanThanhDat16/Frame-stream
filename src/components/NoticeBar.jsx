import { NOTICE } from '../constants';

// Dòng cảnh báo 18+ chạy trên cùng frame (mô-típ chung của các overlay stream VN).
function NoticeBar() {
  return (
    <div className="absolute left-0 right-0 top-0 z-30 flex h-[var(--fr-notice)] items-center overflow-hidden border-b border-neon-orange/20 bg-[linear-gradient(90deg,rgba(255,122,0,0.16),rgba(0,0,0,0.85)_45%,rgba(157,0,255,0.14))]">
      <div className="z-10 flex h-full shrink-0 items-center gap-1.5 border-r border-neon-orange/30 bg-neon-orange px-3 text-black">
        <span className="text-[13px] font-black leading-none">18+</span>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div className="absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-black/80 to-transparent" />
        <div className="flex animate-marquee-slow whitespace-nowrap">
          {[0, 1, 2].map((copy) => (
            <span key={copy} className="px-8 font-mono text-[11px] tracking-[0.22em] text-white/60">
              {NOTICE}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NoticeBar;
