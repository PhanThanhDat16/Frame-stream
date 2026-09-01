import { Rivet } from './Hardware';
import { STAGE_PLATE } from '../constants';

/*
 * Biển men treo dưới cạnh trên của bezel, thả vào trong lòng khung hình.
 *
 * Nền sáng chữ tối — ngược hoàn toàn với phần còn lại của overlay. Đó là lý do
 * nó đọc được ngay cả khi gameplay phía sau sáng trắng, và là cách tạo thứ bậc
 * mà không phải bơm thêm màu hay thêm quầng sáng.
 *
 * Container trải đúng bề ngang stage rồi justify-center, nên biển căn giữa theo
 * khung hình chứ không theo canvas (cạnh phải đã bị cột chat chiếm).
 */
function StagePlate() {
  return (
    <div
      className="pointer-events-none absolute left-[var(--ae-gutter)] right-[var(--ae-stage-right)] z-30 flex justify-center"
      style={{ top: 'calc(var(--ae-stage-top) + var(--ae-bezel) - 1px)' }}
    >
      <div className="ae-plate flex items-center gap-3 rounded-b-[8px] py-[7px] pl-4 pr-4">
        <Rivet size={5} className="opacity-45" />

        <span className="ae-embossed font-heavy text-[15px] leading-none tracking-[0.06em] text-ink">
          {STAGE_PLATE}
        </span>

        {/* Vạch nhấn — hình vuông đặc, không phải chấm phát sáng nhấp nháy */}
        <span className="block h-[9px] w-[3px] rounded-[1px] bg-ember" />

        <Rivet size={5} className="opacity-45" />
      </div>
    </div>
  );
}

export default StagePlate;
