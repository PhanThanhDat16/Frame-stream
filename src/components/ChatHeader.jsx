import { ICONS } from '../constants';

// Header của chatbox: icon neon + biển "CHAT BOX" + badge LIVE.
function ChatHeader() {
  return (
    <div className="relative flex h-[46px] shrink-0 items-center justify-between border-b border-neon-cyan/20 bg-[linear-gradient(90deg,rgba(0,240,255,0.18),rgba(14,18,24,0.75))] px-3.5">
      <div className="flex items-center gap-2.5">
        <img
          src={ICONS.CHAT}
          alt=""
          aria-hidden="true"
          className="h-[26px] w-[26px] object-contain drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]"
        />
        <span className="text-[12px] font-black tracking-[0.22em] drop-shadow-[0_0_10px_rgba(0,240,255,0.55)]">
          CHAT BOX
        </span>
        <span className="flex items-center gap-1 rounded border border-neon-pink/40 bg-neon-pink/15 px-1.5 py-[2px] font-mono text-[9px] font-bold text-neon-pink">
          <span className="h-1 w-1 animate-pulse rounded-full bg-neon-pink shadow-[0_0_5px_#FF4D9E]" />
          LIVE
        </span>
      </div>

      <div className="flex gap-1">
        <div className="h-2 w-2 rounded-full bg-white/20" />
        <div className="h-2 w-2 rounded-full bg-white/20" />
        <div className="h-2 w-2 rounded-full bg-neon-cyan/70 shadow-[0_0_6px_rgba(0,240,255,0.7)]" />
      </div>
    </div>
  );
}

export default ChatHeader;
