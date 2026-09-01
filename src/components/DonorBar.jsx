import DonorTicker from './DonorTicker';
import { Glyph, Rivet } from './Hardware';

/*
 * Thanh TOP DONATE.
 *
 * Nhãn dùng biển men sáng chữ tối, cạnh dưới thanh là một vạch cam ĐẶC 2px —
 * cặp với vạch cam trên thanh deck để đóng khung overlay.
 *
 * Không đổi vạch này thành gradient. Ba màu chuyển tiếp trong một đường kẻ 2px
 * là thứ gần như không nhà thiết kế nào chọn, và là dấu hiệu dễ nhận ra nhất
 * của giao diện do máy sinh.
 */
function DonorBar() {
  return (
    <div className="ae-panel ae-grain absolute left-0 right-0 top-[var(--ae-notice)] z-40 flex h-[var(--ae-topbar)] items-stretch">
      <div className="ae-brushed pointer-events-none absolute inset-0 opacity-[0.035]" />

      {/* Nhãn */}
      <div className="relative flex shrink-0 items-center pl-3.5 pr-4">
        <div className="ae-plate flex items-center gap-2.5 rounded-[6px] py-[6px] pl-2.5 pr-3.5">
          <Glyph name="trophy" size={15} className="shrink-0 text-ink/70" />
          <span className="ae-embossed font-heavy text-[12px] leading-none tracking-[0.03em] text-ink">
            TOP DONATE
          </span>
        </div>
        <Rivet size={5} className="absolute right-[6px] top-[9px] opacity-60" />
        <Rivet size={5} className="absolute bottom-[9px] right-[6px] opacity-60" />
      </div>

      {/* Chỉ vát dọc ngăn nhãn với ticker */}
      <div className="my-2 w-[1px] shrink-0 bg-gradient-to-b from-transparent via-bone/12 to-transparent" />

      <DonorTicker />

      {/* Vạch cam đặc + đường vát tối bên dưới */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0">
        <div className="h-[2px] w-full bg-ember" />
      </div>
    </div>
  );
}

export default DonorBar;
