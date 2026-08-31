import { ICONS, STAGE_TAG } from '../constants';

/*
 * Tab gắn vào cạnh dưới khung live.
 * Nhãn để chung chung (không gắn tên game cụ thể) vì stream nhiều game.
 */
function StageTag() {
  return (
    <div className="pointer-events-none absolute bottom-[calc(var(--fr-bottombar)-1px)] left-1/2 z-30 -translate-x-1/2">
      <div className="flex items-center gap-2.5 rounded-t-xl border-x border-t border-neon-cyan/45 bg-[linear-gradient(180deg,rgba(0,240,255,0.18),rgba(0,0,0,0.92))] px-5 pb-2 pt-1.5 shadow-[0_-6px_22px_rgba(0,240,255,0.3)] backdrop-blur-md">
        <img
          src={ICONS.GAMEPAD}
          alt=""
          aria-hidden="true"
          className="h-[28px] w-[28px] object-contain drop-shadow-[0_0_9px_rgba(157,0,255,0.75)]"
        />
        <span className="font-display text-[15px] font-black tracking-[0.24em] text-white drop-shadow-[0_0_12px_rgba(0,240,255,0.7)]">
          {STAGE_TAG}
        </span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-pink opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-pink shadow-[0_0_8px_#FF4D9E]" />
        </span>
      </div>
    </div>
  );
}

export default StageTag;
