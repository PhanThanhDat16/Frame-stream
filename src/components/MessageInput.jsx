import { useState } from 'react';
import { FiSend, FiPaperclip, FiSmile } from 'react-icons/fi';

function MessageInput({ onSendMessage }) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-gray-200 px-6 py-4 bg-white">
      <div className="flex items-end gap-3">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600">
          <FiPaperclip size={20} />
        </button>

        <div className="flex-1 bg-gray-100 rounded-lg px-4 py-2 flex items-center gap-2">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Nhập tin nhắn..."
            className="flex-1 bg-transparent outline-none resize-none max-h-20 text-gray-900"
            rows="1"
          />
          <button className="p-1 hover:bg-gray-200 rounded transition-colors text-gray-600">
            <FiSmile size={20} />
          </button>
        </div>

        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-500 disabled:text-gray-400 disabled:hover:bg-transparent"
        >
          <FiSend size={20} />
        </button>
      </div>
    </div>
  );
}

export default MessageInput;
