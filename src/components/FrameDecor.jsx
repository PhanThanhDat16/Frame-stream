import { ICONS } from '../constants';

/*
 * Đồ trang trí bám quanh khung live — cách bố trí học từ overlay tham khảo:
 * vật trang trí bám vào viền khung rồi lấn vào trong màn hình một chút, giống
 * cách tab "GAME ON" nhô ra khỏi cạnh dưới.
 *
 * Tất cả pointer-events-none và nằm ở mép khung nên gần như không che gameplay.
 */

// Đồ treo: sợi dây mảnh + icon lắc quanh điểm treo (origin-top).
function Hanging({ src, left, right, size, cord, animation, delay }) {
  return (
    <div
      className="absolute top-[var(--fr-stage-top)] z-30 flex flex-col items-center"
      style={{ left, right }}
    >
      {/* Dây treo bắt đầu ngay trên viền khung */}
      <div
        className="w-[2px] bg-gradient-to-b from-transparent via-white/25 to-white/40"
        style={{ height: cord }}
      />
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`${animation} origin-top object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.6)]`}
        style={{ width: size, animationDelay: delay }}
      />
    </div>
  );
}

function FrameDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {/* Đèn ông sao treo cạnh trên, phía trái khung */}
      <Hanging
        src={ICONS.DEN_ONG_SAO}
        left="calc(var(--fr-gutter) + 96px)"
        size={108}
        cord={26}
        animation="animate-sway"
      />

      {/* Mặt trăng treo cạnh trên, phía phải khung */}
      <Hanging
        src={ICONS.MAT_TRANG}
        right="calc(var(--fr-stage-right) + 70px)"
        size={126}
        cord={34}
        animation="animate-sway-slow"
        delay="-1.6s"
      />

      {/* Máy bay bay lơ lửng góc dưới-trái khung */}
      <img
        src={ICONS.MAY_BAY}
        alt=""
        aria-hidden="true"
        className="absolute bottom-[calc(var(--fr-bottombar)-4px)] left-[calc(var(--fr-gutter)+34px)] w-[152px] animate-drift object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.6)]"
      />
    </div>
  );
}

export default FrameDecor;
