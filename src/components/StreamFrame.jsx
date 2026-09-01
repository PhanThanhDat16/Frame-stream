import { useEffect, useRef, useState } from 'react';

import NoticeStrip from './NoticeStrip';
import DonorBar from './DonorBar';
import ScreenWell from './ScreenWell';
import StagePlate from './StagePlate';
import OnAirLamp from './OnAirLamp';
import Trinkets from './Trinkets';
import SideRail from './SideRail';
import DeckBar from './DeckBar';
import { FRAME } from '../constants';

/*
 * ============================================================================
 * Overlay "Arcade Ember" — gốc của cả frame.
 *
 * Canvas luôn là 1920×1080 cố định rồi transform: scale() cho khớp cửa sổ, nên
 * mọi kích thước px giữ đúng tỉ lệ bản thiết kế ở mọi cỡ màn. scale = min(theo
 * ngang, theo dọc) nên frame vừa cả 2 chiều, không bao giờ sinh scrollbar.
 *
 * Bốn luật của bản dựng này — phá luật nào thì frame tụt ngay về vẻ "template
 * tối phát sáng" mà bất kỳ ai cũng nhận ra là máy sinh:
 *
 *   1. Nền là VẬT LIỆU, không phải màn hình. Mặt tủ sơn petrol, một nguồn sáng
 *      lạnh hắt từ trên-trái, một vệt ấm rất mờ ở dưới-phải, tối dần bốn góc,
 *      phủ hạt nhiễu phim. Không dùng #000 và không rắc quầng neon vào góc.
 *
 *   2. Đúng MỘT màu nhấn. Hai vạch cam đặc (dưới thanh donate, trên thanh deck)
 *      đóng khung overlay. Không có kẻ gradient nhiều màu ở bất kỳ đâu.
 *
 *   3. Bốn vật liệu, không hơn: kim loại nổi, hốc lõm, men sáng, men cam.
 *      Nguồn sáng luôn từ trên — cạnh trên sáng, cạnh dưới tối, không ngoại lệ.
 *
 *   4. Chỉ đèn ON AIR được phát sáng. Muốn nhấn chỗ khác thì dùng nền sáng chữ
 *      tối; thêm quầng sáng thứ hai là mất luôn điểm nhìn.
 *
 * Chi tiết đầy đủ ở DESIGN.md.
 * ============================================================================
 */
function StreamFrame() {
  const wrapperRef = useRef(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setScale(Math.min(width / FRAME.WIDTH, height / FRAME.HEIGHT));
      }
    });
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="ae-scope flex h-full w-full items-center justify-center bg-cab-950"
    >
      <div
        className="relative select-none overflow-hidden bg-cab-900"
        style={{ width: FRAME.WIDTH * scale, height: FRAME.HEIGHT * scale }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: FRAME.WIDTH, height: FRAME.HEIGHT, transform: `scale(${scale})` }}
        >
          {/* --- Mặt tủ: màu sơn + vân chải + hạt nhiễu + tối góc --- */}
          <div className="ae-face ae-grain absolute inset-0" />
          <div className="ae-brushed pointer-events-none absolute inset-0 opacity-[0.028]" />
          <div className="ae-vignette pointer-events-none absolute inset-0" />

          {/* --- Hai hốc khoét vào mặt tủ --- */}
          <ScreenWell />
          <SideRail />

          {/* --- Phần cứng gắn lên khung hình --- */}
          <StagePlate />
          <OnAirLamp />
          <Trinkets />

          {/* --- Hai thanh ngang --- */}
          <NoticeStrip />
          <DonorBar />
          <DeckBar />
        </div>
      </div>
    </div>
  );
}

export default StreamFrame;
