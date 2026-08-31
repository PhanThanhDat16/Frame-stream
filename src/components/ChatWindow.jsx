import ChatHeader from './ChatHeader';

/*
 * Chỉ còn khung + nền: phần nội dung chat, ô nhập và số viewer đã bỏ.
 * Vùng trống bên dưới header là chỗ để chèn widget chat thật (Streamlabs,
 * Nightbot, ...) làm Browser Source riêng đè lên trong OBS.
 */
function ChatWindow() {
  return (
    <div className="mx-3 flex h-[var(--fr-chatbox-h)] shrink-0 flex-col overflow-hidden rounded-[14px] border border-white/10 bg-black/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm">
      <ChatHeader />
      <div className="min-h-0 flex-1" />
    </div>
  );
}

export default ChatWindow;
