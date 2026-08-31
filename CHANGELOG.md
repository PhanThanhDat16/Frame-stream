# Changelog

Tất cả các thay đổi đáng chú ý cho dự án Frame Stream Chat sẽ được ghi lại tại đây.

Format dựa trên [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
và dự án này tuân theo [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-08-31

### ✨ Thêm mới

- ✅ Cấu trúc dự án React + TailwindCSS cơ bản
- ✅ 7 components chính:
  - `Sidebar` - Danh sách cuộc trò chuyện
  - `ChatWindow` - Cửa sổ chat
  - `ChatHeader` - Header thông tin chat
  - `MessageList` - Danh sách tin nhắn
  - `Message` - Component tin nhắn đơn
  - `MessageInput` - Input gửi tin nhắn
  - `SearchBar` - Thanh tìm kiếm

- ✅ State Management:
  - `ChatContext` - Global state management
  - `useChatContext` hook

- ✅ Custom Hooks:
  - `useForm` - Quản lý form state
  - `useFetch` - Fetch data
  - `useLocalStorage` - Local storage management
  - `useClickOutside` - Detect click outside

- ✅ Utilities:
  - API client functions (`get`, `post`, `put`, `del`)
  - Date/time formatting functions
  - String utilities
  - Validation helpers

- ✅ Styling:
  - Tailwind CSS configuration
  - Custom utility classes
  - Responsive design

- ✅ Configuration:
  - Vite setup
  - PostCSS + Tailwind
  - ESLint configuration
  - Prettier configuration

- ✅ Documentation:
  - README.md
  - SETUP.md
  - DEVELOPER_GUIDE.md
  - PROJECT_STRUCTURE.md
  - CHANGELOG.md

- ✅ Mock Data:
  - Sample chats
  - Sample messages
  - Sample users
  - Sample notifications

### 🔧 Công nghệ

- React 18.2.0
- Vite 4.4.5
- TailwindCSS 3.3.2
- React Icons 4.11.0
- React Router DOM 6.14.0 (prepared)
- Axios 1.4.0 (prepared)
- Date-fns 2.30.0 (prepared)

### 📚 Tài liệu

- ✅ Setup guide hoàn chỉnh
- ✅ Hướng dẫn developer
- ✅ Cấu trúc dự án chi tiết
- ✅ Ví dụ code

### 🎨 Tính năng

- ✅ Giao diện responsive
- ✅ Dark/Light theme support (sẵn sàng)
- ✅ Animations
- ✅ Custom Tailwind utilities
- ✅ Modular component structure

---

## Sắp tới

- [ ] Authentication system
- [ ] Real-time messaging with WebSocket
- [ ] File upload
- [ ] Video/Audio calls
- [ ] User profiles
- [ ] Settings page
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

**Phiên bản hiện tại: 1.0.0**

Ngày cập nhật: 31/08/2024
