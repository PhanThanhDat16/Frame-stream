import { Glyph, Rivet } from './Hardware';
import { VIEWER_COUNT } from '../constants';

/*
 * Ô chat — chỉ khung + hốc rỗng. Nội dung chat thật sẽ là một Browser Source
 * riêng (Streamlabs / Nightbot) đè lên trong OBS.
 *
 * Header là thanh kim loại tối, nhãn "CHAT BOX" là một tấm men nhỏ gắn lên đó.
 * Nguyên tắc xuyên suốt bản dựng: nền sáng chỉ dành cho nhãn, không dành cho
 * mảng lớn.
 */
function ChatWell() {
  return (
    <div className="relative mx-3 flex h-[var(--ae-chatwell-h)] shrink-0 flex-col overflow-hidden rounded-[8px] border border-bone/10">
      <Header />

      {/* Hốc chat */}
      <div className="relative min-h-0 flex-1 bg-cab-950/[0.94]">
        <div className="ae-recess pointer-events-none absolute inset-0" />
        <div className="ae-grain pointer-events-none absolute inset-0" />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="ae-plate-dark ae-grain relative flex h-[44px] shrink-0 items-center justify-between overflow-hidden px-2.5">
      <div className="flex items-center gap-2.5">
        <div className="ae-plate flex items-center gap-[7px] rounded-[5px] py-[4px] pl-[7px] pr-2.5">
          <Glyph name="chat" size={13} className="text-ink/70" />
          <span className="ae-embossed font-heavy text-[10.5px] leading-none tracking-[0.04em] text-ink">
            CHAT BOX
          </span>
        </div>

        <span className="flex items-center gap-[6px]">
          <span className="block h-[6px] w-[6px] rounded-full bg-ember shadow-[0_0_7px_rgba(228,87,46,0.85)]" />
          <span className="ae-label text-[11.5px] leading-none tracking-[0.12em] text-ember-400">
            LIVE
          </span>
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <span className="ae-meta text-[11px] leading-none text-bone/45">
          {VIEWER_COUNT.toLocaleString('vi-VN')} xem
        </span>
        <Rivet size={5} className="opacity-70" />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-ember/45" />
    </div>
  );
}

export default ChatWell;
