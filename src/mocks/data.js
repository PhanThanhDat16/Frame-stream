// Mock data for development and testing
export const mockChats = [
  {
    id: 1,
    name: 'Công việc',
    avatar: '💼',
    lastMessage: 'Đã xong dự án chưa?',
    timestamp: '2024-08-31T10:30:00',
    unread: 2,
    members: ['user1', 'user2'],
  },
  {
    id: 2,
    name: 'Nhóm bạn',
    avatar: '👥',
    lastMessage: 'Chiều nay đi chơi không?',
    timestamp: '2024-08-31T09:15:00',
    unread: 5,
    members: ['user1', 'user2', 'user3', 'user4'],
  },
  {
    id: 3,
    name: 'Dự án',
    avatar: '📋',
    lastMessage: 'Cập nhật code mới',
    timestamp: '2024-08-31T08:00:00',
    unread: 0,
    members: ['user1', 'user5', 'user6'],
  },
];

export const mockMessages = [
  {
    id: 1,
    sender: 'Người dùng khác',
    avatar: '👤',
    text: 'Xin chào! Bạn khỏe không?',
    timestamp: '2024-08-31T10:30:00',
    isOwn: false,
    status: 'delivered',
  },
  {
    id: 2,
    sender: 'Bạn',
    avatar: '👨',
    text: 'Tôi khỏe, cảm ơn! Bạn thì sao?',
    timestamp: '2024-08-31T10:31:00',
    isOwn: true,
    status: 'read',
  },
  {
    id: 3,
    sender: 'Người dùng khác',
    avatar: '👤',
    text: 'Tôi cũng tốt lắm',
    timestamp: '2024-08-31T10:32:00',
    isOwn: false,
    status: 'delivered',
  },
];

export const mockUser = {
  id: 'user1',
  name: 'Tôi',
  email: 'user@example.com',
  avatar: '👨',
  status: 'online',
  bio: 'Software Developer',
};

export const mockUsers = [
  {
    id: 'user1',
    name: 'Tôi',
    email: 'user@example.com',
    avatar: '👨',
    status: 'online',
  },
  {
    id: 'user2',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '👤',
    status: 'online',
  },
  {
    id: 'user3',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: '👩',
    status: 'away',
  },
  {
    id: 'user4',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    avatar: '👨‍💼',
    status: 'offline',
  },
];

export const mockNotifications = [
  {
    id: 1,
    type: 'message',
    title: 'Tin nhắn mới',
    message: 'John gửi cho bạn một tin nhắn',
    timestamp: '2024-08-31T10:30:00',
    read: false,
  },
  {
    id: 2,
    type: 'call',
    title: 'Cuộc gọi',
    message: 'Jane gọi cho bạn',
    timestamp: '2024-08-31T10:15:00',
    read: true,
  },
];
