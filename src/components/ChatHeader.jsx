import { FiMoreVertical, FiPhone, FiVideo } from 'react-icons/fi';

function ChatHeader({ chat }) {
  return (
    <div className="border-b border-dark-700 px-6 py-4 flex items-center justify-between bg-dark-800">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{chat.avatar}</span>
        <div>
          <h2 className="text-lg font-semibold text-white">{chat.name}</h2>
          <p className="text-sm text-slate-400">Active now</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors" title="Gọi thoại">
          <FiPhone size={20} className="text-slate-300" />
        </button>
        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors" title="Gọi video">
          <FiVideo size={20} className="text-slate-300" />
        </button>
        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors" title="Thêm tuỳ chọn">
          <FiMoreVertical size={20} className="text-slate-300" />
        </button>
      </div>
    </div>
  );
}

export default ChatHeader;
