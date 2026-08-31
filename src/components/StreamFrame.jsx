import { useEffect, useRef, useState } from 'react';
import StageBackdrop from './StageBackdrop';
import NoticeBar from './NoticeBar';
import TopBar from './TopBar';
import SafeAreaGuide from './SafeAreaGuide';
import SidePanel from './SidePanel';
import StageTag from './StageTag';
import FrameDecor from './FrameDecor';
import LiveTag from './LiveTag';
import BottomBar from './BottomBar';
import { FRAME } from '../constants';

/*
 * Overlay full màn hình.
 *
 * Layout bên trong luôn là canvas cố định đúng 1920x1080 rồi transform: scale()
 * cho khớp cửa sổ — mọi kích thước px giữ đúng tỉ lệ bản thiết kế ở mọi cỡ màn.
 *
 * scale = min(theo ngang, theo dọc) nên frame luôn vừa cả 2 chiều: không bao
 * giờ sinh scrollbar, và trên màn 16:9 thì phủ kín viewport.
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
    <div ref={wrapperRef} className="flex h-full w-full items-center justify-center bg-black">
      <div
        className="relative select-none overflow-hidden bg-frame-stage"
        style={{ width: FRAME.WIDTH * scale, height: FRAME.HEIGHT * scale }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: FRAME.WIDTH,
            height: FRAME.HEIGHT,
            transform: `scale(${scale})`,
          }}
        >
          {/* Ánh sáng nền của khung (chỉ thấy ở các khe hở, vùng live vẫn đen) */}
          <div className="absolute inset-0 bg-[radial-gradient(1400px_700px_at_15%_0%,rgba(0,240,255,0.10),transparent),radial-gradient(1100px_600px_at_92%_100%,rgba(157,0,255,0.12),transparent)]" />

          <StageBackdrop />
          <NoticeBar />
          <TopBar />
          <SafeAreaGuide />
          <LiveTag />
          <SidePanel />
          <StageTag />
          <FrameDecor />
          <BottomBar />
        </div>
      </div>
    </div>
  );
}

export default StreamFrame;
