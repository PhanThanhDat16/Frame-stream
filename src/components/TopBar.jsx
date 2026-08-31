import DonorTicker from './DonorTicker';

// Hàng TOP DONATE, nằm ngay dưới NoticeBar.
function TopBar() {
  return (
    <div className="absolute left-0 right-0 top-[var(--fr-notice)] z-20 flex h-[var(--fr-topbar)] items-stretch border-b border-white/10 bg-black/80 backdrop-blur-xl">
      {/* Biển "TOP DONATE:" — vát chéo cạnh phải cho giống plate của overlay stream */}
      <div className="relative flex shrink-0 items-center gap-2.5 bg-[linear-gradient(90deg,rgba(0,240,255,0.22),rgba(0,240,255,0.06))] pl-5 pr-7 [clip-path:polygon(0_0,100%_0,calc(100%-16px)_100%,0_100%)]">
        <span className="text-[15px] leading-none text-neon-cyan drop-shadow-[0_0_6px_rgba(0,240,255,0.9)]">
          ✦
        </span>
        <span className="text-[13px] font-black tracking-[0.18em] drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">
          TOP DONATE:
        </span>
      </div>

      <DonorTicker />

      {/* Đường neon dưới top bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-orange opacity-80 shadow-[0_0_12px_rgba(0,240,255,0.6)]" />
    </div>
  );
}

export default TopBar;
