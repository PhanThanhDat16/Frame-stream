import { useEffect, useRef } from 'react';
import Message from './Message';

function MessageList({ messages }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-white">
      <div className="flex justify-center">
        <span className="text-xs text-gray-500 px-3 py-1 bg-gray-100 rounded-full">Hôm nay</span>
      </div>

      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}

      <div ref={messagesEndRef} />
    </div>
  );
}

export default MessageList;
