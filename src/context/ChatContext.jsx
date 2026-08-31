import { createContext, useState, useCallback, useContext } from 'react';

// Create the context
const ChatContext = createContext();

// Provider component
export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Chat actions
  const selectChat = useCallback((chat) => {
    setCurrentChat(chat);
    setMessages([]); // Reset messages when switching chat
  }, []);

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const addChat = useCallback((chat) => {
    setChats((prev) => [chat, ...prev]);
  }, []);

  const updateChat = useCallback((chatId, updates) => {
    setChats((prev) => prev.map((chat) => (chat.id === chatId ? { ...chat, ...updates } : chat)));
  }, []);

  const deleteChat = useCallback((chatId) => {
    setChats((prev) => prev.filter((chat) => chat.id !== chatId));
  }, []);

  // Message actions
  const deleteMessage = useCallback((messageId) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  }, []);

  const updateMessage = useCallback((messageId, updates) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, ...updates } : msg)));
  }, []);

  // Error and loading
  const setAppError = useCallback((err) => {
    setError(err);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    // State
    chats,
    currentChat,
    messages,
    user,
    loading,
    error,

    // Chat actions
    selectChat,
    addChat,
    updateChat,
    deleteChat,
    setChats,
    setCurrentChat,

    // Message actions
    addMessage,
    deleteMessage,
    updateMessage,
    setMessages,

    // User actions
    setUser,

    // Loading and error
    setLoading,
    setAppError,
    clearError,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

// Custom hook to use ChatContext
export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within ChatProvider');
  }
  return context;
};

export default ChatContext;
