import StreamerBadge from './StreamerBadge';
import ChatWindow from './ChatWindow';
import { CHANNEL } from '../constants';

/*
 * Cột phải: ảnh nghệ thuật của streamer làm nền, nameplate nằm trên ảnh,
 * chatbox kính mờ để ảnh vẫn ánh qua.
 * Đây là bố cục "chat over art/wallpaper background" — cách các overlay xịn
 * dùng để cột chat không bị phẳng như một hộp đen.
 */
function SidePanel() {
  return (
    <div className="absolute bottom-[var(--fr-bottombar)] right-[var(--fr-gutter)] top-[var(--fr-stage-top)] z-20 w-[var(--fr-chat-w)]">
      {/* Hắt sáng ngoài cột */}
      <div className="neon-tube pointer-events-none absolute -inset-[2px] rounded-[20px] opacity-70" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[18px] border border-neon-cyan/30">
        {/* Nền: ảnh nhân vật + lớp phủ tối dần xuống dưới cho chữ dễ đọc */}
        <img
          src={CHANNEL.ART}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,12,0.18)_0%,rgba(6,8,12,0.48)_22%,rgba(6,8,12,0.72)_45%,rgba(4,6,10,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_0%,rgba(0,240,255,0.20),transparent_60%)]" />

        {/* Vài đốm sáng cho có chiều sâu */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute left-[18%] top-[26%] h-1 w-1 animate-pulse rounded-full bg-neon-cyan/60 blur-[1px]" />
          <span className="absolute left-[72%] top-[16%] h-[3px] w-[3px] animate-pulse rounded-full bg-neon-violet/50 blur-[2px]" />
          <span className="absolute left-[46%] top-[34%] h-1 w-1 animate-pulse rounded-full bg-white/40 blur-[1px]" />
        </div>

        {/* Chatbox chiều cao cố định, chừa khoảng trống ở đáy cột */}
        <div className="relative flex h-full flex-col">
          <StreamerBadge />
          <ChatWindow />
        </div>
      </div>
    </div>
  );
}

export default SidePanel;
