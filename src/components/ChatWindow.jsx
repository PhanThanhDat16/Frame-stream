import { useState } from 'react';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import './ChatWindow.css';

function ChatWindow({ selectedChat, chats }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Người dùng khác',
      avatar: '👤',
      text: 'Xin chào! Bạn khỏe không?',
      timestamp: '10:30',
      isOwn: false,
    },
    {
      id: 2,
      sender: 'Bạn',
      avatar: '👨',
      text: 'Tôi khỏe, cảm ơn! Bạn thì sao?',
      timestamp: '10:31',
      isOwn: true,
    },
    {
      id: 3,
      sender: 'Người dùng khác',
      avatar: '👤',
      text: 'Tôi cũng tốt lắm',
      timestamp: '10:32',
      isOwn: false,
    },
  ]);

  const handleSendMessage = (text) => {
    const newMessage = {
      id: messages.length + 1,
      sender: 'Bạn',
      avatar: '👨',
      text,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      isOwn: true,
    };
    setMessages([...messages, newMessage]);
  };

  if (!selectedChat) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="text-center text-slate-400">
          <div className="text-6xl mb-4">💬</div>
          <h2 className="text-2xl font-semibold text-white mb-2">Chào mừng!</h2>
          <p className="text-slate-400">Chọn một cuộc trò chuyện để bắt đầu</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <ChatHeader chat={selectedChat} />
      <div className="flex-1 overflow-y-auto p-4">
        <MessageList messages={messages} />
      </div>
      <div className="px-4 py-3 border-t border-dark-700 bg-dark-800">
        <MessageInput onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}

export default ChatWindow;
