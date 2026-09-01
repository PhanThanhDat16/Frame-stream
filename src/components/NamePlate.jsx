import { Rivet } from './Hardware';
import { CHANNEL } from '../constants';

/*
 * Nameplate đầu cột phải.
 *
 * Tên kênh là một tấm men dập nổi: chữ tối trên nền sáng, bắt vít bốn góc.
 * Không phát sáng, nhưng tương phản cao hơn hẳn nên đọc rõ hơn.
 *
 * Đừng thay bằng viền LED cầu vồng xoay tròn — đắt về mã, rẻ về thị giác, và là
 * mô-típ có mặt trong gần như mọi bản overlay do AI sinh ra.
 */
function NamePlate() {
  return (
    <div className="relative flex shrink-0 items-center gap-3.5 px-4 pb-4 pt-4">
      {/* Avatar trong vành men, đổ bóng cứng như một huy hiệu gắn nổi */}
      <div className="relative shrink-0">
        <div className="relative h-[70px] w-[70px] overflow-hidden rounded-full border-[3px] border-bone-200 bg-cab-800 shadow-[0_3px_0_rgba(5,12,13,0.65),0_10px_20px_rgba(0,0,0,0.5)]">
          <img
            src={CHANNEL.FACE}
            alt={`${CHANNEL.NAME} avatar`}
            className="h-full w-full scale-[1.18] object-contain object-bottom"
          />
        </div>
        {/* Đèn báo online — chấm đặc, không quầng */}
        <span className="absolute bottom-[3px] right-[3px] h-[13px] w-[13px] rounded-full border-[2.5px] border-cab-950 bg-sage" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-[7px] flex items-center gap-2">
          <span className="block h-[2px] w-[14px] bg-ember" />
          <span className="ae-label text-[11px] tracking-[0.16em] text-bone/45">
            {CHANNEL.KICKER}
          </span>
        </div>

        <div className="ae-plate relative inline-flex items-center rounded-[7px] py-[5px] pl-4 pr-4">
          <span className="ae-embossed font-heavy text-[31px] leading-[1.05] tracking-[0.01em] text-ink">
            {CHANNEL.NAME}
          </span>
          <Rivet size={4.5} className="absolute left-[5px] top-[5px] opacity-40" />
          <Rivet size={4.5} className="absolute bottom-[5px] left-[5px] opacity-40" />
          <Rivet size={4.5} className="absolute right-[5px] top-[5px] opacity-40" />
          <Rivet size={4.5} className="absolute bottom-[5px] right-[5px] opacity-40" />
        </div>

        <div className="mt-[9px] inline-flex items-center gap-2 rounded-[4px] border border-bone/12 bg-cab-950/60 px-2 py-[3px]">
          <span className="block h-[5px] w-[5px] rounded-full bg-gold" />
          <span className="ae-label text-[11.5px] tracking-[0.1em] text-gold">
            {CHANNEL.TAGLINE}
          </span>
        </div>
      </div>
    </div>
  );
}

export default NamePlate;
