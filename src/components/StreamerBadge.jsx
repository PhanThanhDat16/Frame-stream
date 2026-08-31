import NeonSign from './NeonSign';
import { CHANNEL } from '../constants';

// Nameplate nằm trên nền ảnh, đầu cột phải. Chữ BYN bọc viền LED RGB chạy.
function StreamerBadge() {
  return (
    <div className="relative flex shrink-0 items-center gap-3 px-4 pb-5 pt-4">
      <div className="relative shrink-0">
        <div className="absolute -inset-[3px] rounded-full bg-gradient-to-br from-neon-cyan via-neon-violet to-neon-orange opacity-90 blur-[3px]" />
        <div className="relative h-[74px] w-[74px] overflow-hidden rounded-full border-2 border-white/25 bg-[linear-gradient(160deg,#132030,#0a0e13)] shadow-[0_0_30px_rgba(0,240,255,0.45)]">
          <img
            src={CHANNEL.FACE}
            alt={`${CHANNEL.NAME} avatar`}
            className="h-full w-full scale-[1.18] object-contain object-bottom"
          />
        </div>
        <div className="absolute bottom-[2px] right-[2px] h-[14px] w-[14px] rounded-full border-2 border-black bg-neon-green shadow-[0_0_10px_#00FF88]" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-1.5 font-mono text-[8px] tracking-[0.42em] text-white/45">
          {CHANNEL.KICKER}
        </div>

        <NeonSign>
          <span className="neon-text block font-display text-[32px] font-black leading-[1.08] tracking-[0.08em]">
            {CHANNEL.NAME}
          </span>
        </NeonSign>

        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-neon-cyan/25 bg-black/50 px-2 py-[3px] font-mono text-[9px] tracking-[0.22em] text-neon-cyan backdrop-blur-sm">
          <span className="h-1 w-1 animate-pulse rounded-full bg-neon-cyan shadow-[0_0_5px_#00F0FF]" />
          {CHANNEL.TAGLINE}
        </div>
      </div>
    </div>
  );
}

export default StreamerBadge;
