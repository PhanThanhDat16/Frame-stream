import { CHANNEL, MASCOT_LINE } from '../constants';

/*
 * Nhân vật đứng ở khoảng trống giữa deck.
 *
 * Bóng đổ là một vệt tối trên mặt deck (vật thể chặn sáng), không phải quầng
 * màu hắt lên (vật thể tự phát sáng). Chỉ riêng chi tiết này quyết định nhân
 * vật đọc ra là "ảnh dán" hay là "đứng trên thanh".
 */
function Mascot() {
  return (
    <div className="pointer-events-none relative flex flex-1 items-end justify-center gap-2 pb-[6px]">
      {/* Biển thoại — nghiêng nhẹ vì đây là thứ được dán lên, không bắt vít */}
      <div
        className="ae-plate relative mb-[34px] rounded-[8px] px-3.5 py-[7px]"
        style={{ transform: 'rotate(-1.8deg)' }}
      >
        <span className="ae-label ae-embossed relative text-[13.5px] leading-none tracking-[0.03em] text-ink/85">
          {MASCOT_LINE}
        </span>
        {/* Đuôi bong bóng thoại, trỏ về phía nhân vật */}
        <span className="absolute -bottom-[7px] right-[16px] block h-0 w-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#ded6c6]" />
      </div>

      <div className="relative">
        {/* Vệt tối dưới chân */}
        <div className="absolute -bottom-[2px] left-1/2 h-[9px] w-[74px] -translate-x-1/2 rounded-[50%] bg-black/55 blur-[5px]" />
        <img
          src={CHANNEL.FACE}
          alt=""
          aria-hidden="true"
          className="ae-drop relative h-[104px] w-auto"
        />
      </div>
    </div>
  );
}

export default Mascot;
