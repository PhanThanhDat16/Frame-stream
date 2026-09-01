import { ICONS, TRINKETS } from '../constants';

/*
 * Đồ trang trí móc quanh khung hình.
 *
 * Hai luật: không quầng neon dưới món nào (dùng bóng đổ ấm như vật thể thật),
 * và mỗi món nghiêng một góc khác nhau. Đồ vật xếp thẳng hàng, cân đối tuyệt
 * đối là dấu hiệu rõ nhất của bố cục do máy sinh ra.
 *
 * Biên độ đung đưa giữ ở 3.5° — chuyển động càng kín đáo càng giống thật.
 */

function Hook({ children, left, right, cord, tilt, animation, delay }) {
  return (
    <div
      className="absolute z-30 flex flex-col items-center"
      style={{ left, right, top: 'calc(var(--ae-stage-top) + var(--ae-bezel))' }}
    >
      {/* Móc gắn vào bezel */}
      <div className="h-[3px] w-[9px] rounded-b-[2px] bg-gradient-to-b from-bone/45 to-bone/15" />
      <div className="w-[1.5px] bg-gradient-to-b from-bone/45 to-bone/20" style={{ height: cord }} />

      <div
        className={`${animation} origin-top`}
        style={{ animationDelay: delay, transform: `rotate(${tilt}deg)` }}
      >
        {children}
      </div>
    </div>
  );
}

function Trinkets() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      <Hook
        left="calc(var(--ae-gutter) + 104px)"
        cord={22}
        tilt={TRINKETS.LEFT_TILT}
        animation="animate-hang"
      >
        <img
          src={ICONS.DEN_ONG_SAO}
          alt=""
          aria-hidden="true"
          className="ae-drop w-[96px] object-contain"
        />
      </Hook>

      <Hook
        right="calc(var(--ae-stage-right) + 78px)"
        cord={30}
        tilt={TRINKETS.RIGHT_TILT}
        animation="animate-hang-slow"
        delay="-2.1s"
      >
        <img
          src={ICONS.MAT_TRANG}
          alt=""
          aria-hidden="true"
          className="ae-drop w-[110px] object-contain"
        />
      </Hook>

      {/* Máy bay lượn ở góc dưới-trái, ngoài vùng gameplay quan trọng */}
      <img
        src={ICONS.MAY_BAY}
        alt=""
        aria-hidden="true"
        className="ae-drop absolute bottom-[calc(var(--ae-deck)+10px)] left-[calc(var(--ae-gutter)+40px)] w-[136px] animate-hover object-contain"
        style={{ transform: 'rotate(-5deg)' }}
      />
    </div>
  );
}

export default Trinkets;
