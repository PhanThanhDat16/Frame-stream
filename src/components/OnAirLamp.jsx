import { Rivet } from './Hardware';
import { ON_AIR } from '../constants';

/*
 * Đèn ON AIR gắn chồng lên góc trên-trái bezel.
 *
 * Đây là thứ DUY NHẤT trong frame được phép phát sáng. Khi viền, chữ, chấm và
 * đường kẻ cùng phát sáng thì không còn gì nổi bật hơn gì — mắt không biết nhìn
 * vào đâu và toàn khung bẹt ra. Một điểm sáng duy nhất trên nền vật liệu tối
 * làm đúng việc mà cả chục quầng neon không làm được.
 */
function OnAirLamp() {
  return (
    <div className="pointer-events-none absolute left-[calc(var(--ae-gutter)+30px)] top-[calc(var(--ae-stage-top)-12px)] z-30">
      <div className="ae-plate-dark ae-grain relative flex items-center gap-2.5 overflow-hidden rounded-[7px] py-[7px] pl-3 pr-3.5">
        {/* Hốc đèn hắt lên nền biển */}
        <div className="ae-lamp-well pointer-events-none absolute inset-0 rounded-[7px]" />

        {/* Bóng đèn */}
        <span className="relative flex h-[9px] w-[9px] animate-lamp items-center justify-center">
          <span className="absolute h-[9px] w-[9px] rounded-full bg-ember shadow-[0_0_10px_rgba(228,87,46,0.95),0_0_20px_rgba(228,87,46,0.5)]" />
          <span className="relative h-[3px] w-[3px] rounded-full bg-bone-100/90" />
        </span>

        <span className="ae-label ae-lamp relative animate-lamp text-[15px] leading-none tracking-[0.13em]">
          {ON_AIR}
        </span>

        <Rivet size={4} className="absolute right-[4px] top-[4px] opacity-70" />
        <Rivet size={4} className="absolute bottom-[4px] right-[4px] opacity-70" />
      </div>
    </div>
  );
}

export default OnAirLamp;
