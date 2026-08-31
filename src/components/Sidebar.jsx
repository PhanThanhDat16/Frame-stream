import { useState } from 'react';
import { FiSearch, FiPlus, FiMenu } from 'react-icons/fi';
import SearchBar from './SearchBar';
import './Sidebar.css';

function Sidebar({ chats, selectedChat, onSelectChat }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(true);

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className={`${isOpen ? 'w-72' : 'w-20'} h-full bg-dark-800 border-r border-dark-700 transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-dark-700 flex items-center justify-between">
        {isOpen && <h1 className="text-2xl font-bold text-white">Frame Stream</h1>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          <FiMenu size={20} />
        </button>
      </div>

      {/* New Chat Button */}
      {isOpen && (
        <button className="m-4 flex items-center justify-center gap-2 w-full px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-all">
          <FiPlus size={20} />
          Cuộc trò chuyện mới
        </button>
      )}

      {/* Search Bar */}
      {isOpen && (
        <div className="px-4 mb-4">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </div>
      )}

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat)}
            className={`w-full px-4 py-3 text-left border-l-4 transition-all ${
              selectedChat?.id === chat.id
                ? 'bg-white/5 border-l-indigo-400'
                : 'border-l-transparent hover:bg-white/3'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{chat.avatar}</span>
              {isOpen && (
                <div>
                  <p className="font-medium text-white">{chat.name}</p>
                  <p className="text-xs text-slate-400">Hôm nay</p>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-dark-700">
          <div className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg">
            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
              U
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Người dùng</p>
              <p className="text-xs text-slate-400 truncate">Online</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;
