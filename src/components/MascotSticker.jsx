import { CHANNEL, MASCOT_LINE } from '../constants';

/*
 * Nhân vật đứng ở khoảng trống giữa bottom bar, nhô lên khỏi mép thanh.
 * Đặt ngoài vùng live để không che video mà vẫn thấy được.
 */
function MascotSticker() {
  return (
    <div className="pointer-events-none relative flex flex-1 items-end justify-center gap-3 pb-1">
      <div className="relative mb-7 rounded-2xl rounded-br-sm border border-neon-cyan/35 bg-black/70 px-3.5 py-2 backdrop-blur-sm">
        <div className="neon-tube absolute inset-0 rounded-2xl rounded-br-sm opacity-50" />
        <span className="relative font-mono text-[11px] text-white/80">{MASCOT_LINE}</span>
      </div>

      <div className="relative animate-floaty">
        <div className="absolute -bottom-1 left-1/2 h-3 w-20 -translate-x-1/2 rounded-[50%] bg-neon-cyan/25 blur-md" />
        <img
          src={CHANNEL.FACE}
          alt=""
          aria-hidden="true"
          className="relative h-[108px] w-auto drop-shadow-[0_0_18px_rgba(0,240,255,0.45)]"
        />
      </div>
    </div>
  );
}

export default MascotSticker;
