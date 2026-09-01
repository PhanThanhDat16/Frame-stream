import { Glyph, Rivet } from './Hardware';
import { DONATE, DONATE_NOTE } from '../constants';

/*
 * Khối donate góc phải deck.
 *
 * Bề rộng = cột chat + 1 gutter, để cạnh trái của khối thẳng hàng với cạnh
 * trái cột chat. Giữ ràng buộc này khi đổi `--ae-rail-w`.
 *
 * Mã QR đặt trong một tấm giấy in dán hơi lệch. Đây là chi tiết "sai có chủ ý"
 * duy nhất trong cả frame: mọi thứ khác đều bắt vít thẳng, riêng thứ được dán
 * lên thì lệch — đúng như ngoài đời.
 */
function DonateBlock() {
  return (
    <div className="relative flex w-[calc(var(--ae-rail-w)+var(--ae-gutter))] shrink-0 items-stretch">
      {/* Chỉ vát dọc ngăn với phần trái của deck */}
      <div className="pointer-events-none absolute inset-y-0 left-0 flex w-[2px]">
        <span className="block h-full w-[1px] bg-black/50" />
        <span className="block h-full w-[1px] bg-bone/[0.08]" />
      </div>

      <div className="flex w-full items-center gap-4 pl-5 pr-4">
        {/* Tấm giấy in mã QR */}
        <div
          className="ae-plate relative shrink-0 rounded-[6px] p-[5px] pb-[9px]"
          style={{ transform: 'rotate(-1.6deg)' }}
        >
          <img
            src={DONATE.QR}
            alt={`Mã QR ủng hộ — ${DONATE.BANK} — ${DONATE.ACCOUNT_NAME}`}
            className="block h-[62px] w-[62px] rounded-[2px] object-contain"
          />
          <span className="ae-meta absolute inset-x-0 bottom-[1px] text-center text-[5.5px] uppercase tracking-[0.1em] text-ink/45">
            {DONATE.BADGES[0]}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Glyph name="gift" size={17} className="shrink-0 text-ember-400" />
            <span className="font-heavy text-[15px] leading-none tracking-[0.03em] text-bone-200">
              DONATE
            </span>
            <span className="ae-plate-ember rounded-[3px] px-[7px] py-[3px]">
              <span className="ae-label text-[11px] leading-none">{DONATE.BANK}</span>
            </span>
          </div>

          <div className="ae-meta mt-[7px] text-[12px] leading-none text-bone/60">
            {DONATE.ACCOUNT_NAME}
            <span className="px-1.5 text-bone/25">·</span>
            {DONATE.BANK}
          </div>

          <div className="mt-[7px] flex items-center gap-2">
            <span className="ae-label rounded-[3px] bg-gold px-[7px] py-[2px] text-[10.5px] leading-none tracking-[0.08em] text-ink">
              {DONATE.BADGES[1]}
            </span>
            <span className="ae-label text-[11.5px] leading-none tracking-[0.04em] text-bone/35">
              {DONATE_NOTE}
            </span>
          </div>
        </div>

        <Rivet size={5} className="absolute right-[8px] top-[10px] opacity-55" />
        <Rivet size={5} className="absolute bottom-[10px] right-[8px] opacity-55" />
      </div>
    </div>
  );
}

export default DonateBlock;
