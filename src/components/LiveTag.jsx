import { ICONS } from '../constants';

// Biển LIVE gắn vào góc trên-trái khung live.
function LiveTag() {
  return (
    <div className="pointer-events-none absolute left-[calc(var(--fr-gutter)+22px)] top-[calc(var(--fr-stage-top)-13px)] z-30">
      <img
        src={ICONS.LIVE}
        alt="LIVE"
        className="h-[42px] w-auto object-contain drop-shadow-[0_0_16px_rgba(255,60,60,0.55)]"
      />
    </div>
  );
}

export default LiveTag;
