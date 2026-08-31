import { FiMoreVertical } from 'react-icons/fi';

function Message({ message }) {
  return (
    <div
      className={`flex gap-3 animate-slideUp ${message.isOwn ? 'justify-end' : 'justify-start'}`}
    >
      {!message.isOwn && (
        <div className="flex-shrink-0 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-lg">
          {message.avatar}
        </div>
      )}

      <div className={`flex flex-col ${message.isOwn ? 'items-end' : 'items-start'}`}>
        <div className="flex items-center gap-2">
          {!message.isOwn && (
            <span className="text-sm font-semibold text-gray-700">{message.sender}</span>
          )}
        </div>

        <div
          className={`mt-1 px-4 py-2 rounded-lg max-w-xs ${
            message.isOwn
              ? 'bg-blue-500 text-white rounded-bl-none'
              : 'bg-gray-200 text-gray-900 rounded-tl-none'
          }`}
        >
          <p className="break-words">{message.text}</p>
        </div>

        <span className="text-xs text-gray-500 mt-1">{message.timestamp}</span>
      </div>

      {message.isOwn && (
        <button className="flex-shrink-0 opacity-0 hover:opacity-100 transition-opacity p-1">
          <FiMoreVertical size={16} className="text-gray-400" />
        </button>
      )}
    </div>
  );
}

export default Message;
