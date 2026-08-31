import DonateCard from './DonateCard';
import SocialPlate from './SocialPlate';
import MascotSticker from './MascotSticker';
import { CHANNEL, SOCIALS, TECH_TAGS } from '../constants';

function BottomBar() {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 flex h-[var(--fr-bottombar)] items-stretch border-t border-white/10 bg-[linear-gradient(180deg,rgba(10,14,19,0.94),rgba(4,6,10,0.99))] backdrop-blur-xl">
      {/* Vân sọc chéo rất mờ cho thanh bớt phẳng */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 1px, transparent 1px 9px)',
        }}
      />

      {/* Đường neon trên bottom bar — đối xứng với đường dưới top bar */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-neon-cyan via-neon-violet to-neon-orange opacity-80 shadow-[0_0_12px_rgba(0,240,255,0.5)]" />

      <div className="relative flex flex-1 items-center gap-5 pl-6">
        {/* Logo tile */}
        <div className="flex shrink-0 items-center gap-4">
          <div className="relative">
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet opacity-40 blur-[7px]" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan to-neon-violet text-[17px] font-black text-black shadow-[0_4px_16px_rgba(0,0,0,0.55)]">
              {CHANNEL.NAME[0]}
            </div>
          </div>
          <div className="h-11 w-[1px] bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent" />
        </div>

        <div className="flex shrink-0 flex-col gap-2">
          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => (
              <SocialPlate key={social.id} {...social} />
            ))}
          </div>

          <div className="flex items-center gap-2 pl-1 font-mono text-[9px] text-white/45">
            {TECH_TAGS.map((tag) => (
              <span
                key={tag.label}
                className="flex items-center gap-1.5 rounded border border-white/10 bg-white/[0.04] py-[3px] pl-1.5 pr-2 tracking-wide"
              >
                <img
                  src={tag.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-[15px] w-[15px] object-contain"
                />
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        <MascotSticker />
      </div>

      <DonateCard />
    </div>
  );
}

export default BottomBar;
