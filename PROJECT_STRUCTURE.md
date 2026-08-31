# Cấu trúc dự án Frame Stream Chat

## 📁 Thư mục chính

```
src/
├── components/          # Các component React
├── context/            # React Context (State management)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── constants/          # Constants
├── App.jsx             # Component chính
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🔍 Chi tiết từng thư mục

### `src/components/`

Chứa tất cả các React component được tổ chức theo functionality:

- **Sidebar.jsx** - Sidebar với danh sách cuộc trò chuyện
  - State: `chats`, `selectedChat`, `searchTerm`, `isOpen`
  - Props: `chats`, `selectedChat`, `onSelectChat`

- **ChatWindow.jsx** - Cửa sổ chat chính
  - State: `messages`, `selectedChat`
  - Props: `selectedChat`, `chats`

- **ChatHeader.jsx** - Header của cửa sổ chat
  - Props: `chat`
  - Features: Hiển thị info chat, call buttons

- **MessageList.jsx** - Danh sách các tin nhắn
  - Props: `messages`
  - Features: Auto scroll to bottom, date separators

- **Message.jsx** - Component hiển thị một tin nhắn
  - Props: `message`
  - Features: Different styles for own/other messages

- **MessageInput.jsx** - Input để gửi tin nhắn
  - State: `message`
  - Props: `onSendMessage`
  - Features: Keyboard shortcuts, emoji support placeholder

- **SearchBar.jsx** - Thanh tìm kiếm
  - Props: `value`, `onChange`

### `src/context/`

React Context cho state management toàn ứng dụng:

- **ChatContext.jsx**
  - State: `chats`, `currentChat`, `messages`, `user`, `loading`, `error`
  - Actions: `selectChat`, `addMessage`, `addChat`, etc.
  - Hook: `useChatContext()`

### `src/hooks/`

Custom React hooks:

- **useCustom.js**
  - `useForm()` - Quản lý form state
  - `useFetch()` - Fetch API data
  - `useLocalStorage()` - Local storage management
  - `useClickOutside()` - Detect click outside

### `src/utils/`

Utility functions:

- **api.js** - API calls
  - `apiCall()`, `get()`, `post()`, `put()`, `del()`
  - Centralized API configuration

- **dateUtils.js** - Date/time functions
  - `formatTime()`, `formatDate()`, `getTimeAgo()`, etc.

- **helpers.js** - General utilities
  - String: `truncate()`, `capitalize()`, `slugify()`
  - Validation: `isEmail()`, `isValidPhone()`
  - Object: `isEmpty()`, `pick()`

### `src/constants/`

Application constants:

- **index.js**
  - API endpoints
  - Message/Chat types
  - User status
  - Notification types
  - Pagination settings

## 🔄 Data Flow

```
App.jsx (State)
├── Sidebar.jsx
│   └── SearchBar.jsx
│
└── ChatWindow.jsx
    ├── ChatHeader.jsx
    ├── MessageList.jsx
    │   └── Message.jsx (multiple)
    └── MessageInput.jsx
```

## 📊 State Management

### Local State

- Mỗi component quản lý state riêng của nó
- Dùng `useState` cho simple state

### Global State (ChatContext)

- Dùng khi nhiều component cần access cùng data
- Chứa: `chats`, `currentChat`, `messages`, `user`

## 🎨 Styling

- **TailwindCSS** cho utility-first CSS
- **Custom utilities** định nghĩa trong `src/index.css`
  - `.glass-effect` - Frosted glass effect
  - `.btn-primary`, `.btn-secondary` - Button styles
  - `.input-field` - Input styles

## 🔌 Kết nối Backend

Sử dụng API utils từ `src/utils/api.js`:

```javascript
import { get, post } from '@/utils/api';

// GET request
const chats = await get('/api/chats');

// POST request
const newMessage = await post('/api/messages', {
  chatId: 1,
  text: 'Hello',
});
```

## 📦 Dependencies

- **react** - UI library
- **react-dom** - DOM rendering
- **react-icons** - Icon library
- **react-router-dom** - Routing (prepared for use)
- **axios** - HTTP client (prepared for use)
- **date-fns** - Date utility (prepared for use)
- **tailwindcss** - CSS framework
- **vite** - Build tool

## 🚀 Quy trình phát triển

### Thêm component mới

1. Tạo file `.jsx` trong `src/components/`
2. Định nghĩa props và state
3. Import trong parent component
4. Style với Tailwind CSS

### Thêm utility function

1. Tạo trong `src/utils/` hoặc `src/hooks/`
2. Export từ file
3. Import khi cần sử dụng

### Kết nối API

1. Định nghĩa endpoint trong `src/constants/`
2. Dùng `get()`, `post()` từ `src/utils/api.js`
3. Xử lý error/loading state

## 📝 Naming Conventions

- **Components**: PascalCase (MyComponent.jsx)
- **Hooks**: camelCase, prefix `use` (useCustomHook)
- **Functions**: camelCase (myFunction)
- **Constants**: UPPER_SNAKE_CASE (MY_CONSTANT)
- **Variables**: camelCase (myVariable)

## ✅ Best Practices

1. **Component separation** - Mỗi component chỉ làm một việc
2. **Reusability** - Tạo generic components với props
3. **Error handling** - Luôn handle API errors
4. **Performance** - Dùng `useCallback`, `useMemo` khi cần
5. **Accessibility** - Thêm alt text, aria labels
6. **Code organization** - Nhóm related code lại

## 🔧 Configuration Files

- `vite.config.js` - Vite configuration
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `.env.example` - Environment variables template
- `.gitignore` - Git ignore rules

---

**Tài liệu này sẽ được cập nhật khi có thay đổi cấu trúc.**
