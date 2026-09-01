import SocialTab from './SocialTab';
import Mascot from './Mascot';
import DonateBlock from './DonateBlock';
import { Glyph } from './Hardware';
import { CHANNEL, SOCIALS, SPEC_CHIPS } from '../constants';

/*
 * Thanh deck dưới cùng — tấm kim loại sơn, có lưới tram in mờ nên bề mặt không
 * bị bẹt. Cạnh trên: vạch cam đặc 3px, đối xứng với vạch cam dưới thanh TOP
 * DONATE. Hai vạch cam đó là thứ đóng khung toàn bộ overlay; đó là lý do màu
 * nhấn chỉ được dùng đúng một màu.
 */
function DeckBar() {
  return (
    <div className="ae-panel ae-grain absolute bottom-0 left-0 right-0 z-30 flex h-[var(--ae-deck)] items-stretch">
      <div className="ae-halftone pointer-events-none absolute inset-0 opacity-[0.035]" />

      {/* Cạnh trên: vạch cam + chỉ sáng ngay dưới nó */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-10">
        <div className="h-[3px] w-full bg-ember" />
        <div className="h-[1px] w-full bg-bone/[0.10]" />
      </div>

      <div className="relative flex flex-1 items-center gap-5 pl-5 pt-[3px]">
        <Logo />

        <div className="flex shrink-0 flex-col gap-[9px]">
          <div className="flex items-center gap-2.5">
            {SOCIALS.map((social) => (
              <SocialTab key={social.id} {...social} />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {SPEC_CHIPS.map((chip) => (
              <span
                key={chip.key}
                className="flex items-center gap-[6px] rounded-[4px] border border-bone/[0.11] bg-bone/[0.025] py-[3px] pl-[6px] pr-2"
              >
                <Glyph name={chip.key} size={12} className="text-bone/35" />
                <span className="ae-label text-[11px] leading-none tracking-[0.06em] text-bone/45">
                  {chip.label}
                </span>
              </span>
            ))}
          </div>
        </div>

        <Mascot />
      </div>

      <DonateBlock />
    </div>
  );
}

/* Dấu hiệu kênh: một khối men cam bắt vào deck. Điểm cam thứ ba và cuối cùng. */
function Logo() {
  return (
    <div className="flex shrink-0 items-center gap-4">
      <div className="ae-plate-ember flex h-[42px] w-[42px] items-center justify-center rounded-[9px]">
        <span className="font-heavy text-[19px] leading-none text-bone-100 drop-shadow-[0_1px_0_rgba(0,0,0,0.35)]">
          {CHANNEL.NAME[0]}
        </span>
      </div>
      {/* Chỉ vát dọc: một sợi tối, một sợi sáng — đúng chiều nguồn sáng */}
      <div className="flex h-[46px] shrink-0">
        <span className="block h-full w-[1px] bg-black/45" />
        <span className="block h-full w-[1px] bg-bone/[0.09]" />
      </div>
    </div>
  );
}

export default DeckBar;
