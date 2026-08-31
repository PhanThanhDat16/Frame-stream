import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats] = useState([
    { id: 1, name: 'Công việc', avatar: '💼' },
    { id: 2, name: 'Nhóm bạn', avatar: '👥' },
    { id: 3, name: 'Dự án', avatar: '📋' },
  ]);

  return (
    <div className="app-root flex h-screen bg-dark-900 text-gray-200">
      <Sidebar chats={chats} selectedChat={selectedChat} onSelectChat={setSelectedChat} />

      {/* Main stage / code area */}
      <main className="flex-1 p-6 flex items-stretch">
        <div className="relative flex-1 rounded-lg border-2 border-gradient p-6 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-transparent via-transparent to-dark-800 opacity-30 pointer-events-none" />
          <div className="z-10 text-center">
            <div className="text-xs uppercase tracking-widest text-slate-400 mb-4">
              Live · Game / Code Screen
            </div>
            <h1 className="text-6xl font-extrabold text-slate-800/20">GAME / CODE</h1>
          </div>

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
            <button className="btn-primary px-6 py-2 bg-black/60 text-green-300 border border-green-600 rounded-full">
              npm run dev
            </button>
          </div>
        </div>
      </main>

      {/* Right chat panel */}
      <aside className="w-96 border-l border-dark-700 bg-dark-800">
        <ChatWindow selectedChat={selectedChat} chats={chats} />
      </aside>
    </div>
  );
}

export default App;
