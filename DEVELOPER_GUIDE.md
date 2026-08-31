# 🚀 Hướng dẫn cho nhà phát triển

## Khám phá dự án

### 1. Cài đặt lần đầu

```bash
# Clone hoặc download repository
cd frame-stream

# Cài đặt dependencies
npm install

# Khởi chạy development server
npm run dev
```

### 2. Kết cấu dự án nhanh chóng

```
src/
├── components/      ← Tất cả React components
├── context/         ← Global state (ChatContext)
├── hooks/          ← Custom React hooks
├── utils/          ← Helper functions
├── constants/      ← App constants
└── App.jsx         ← Root component
```

Xem chi tiết tại [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## Thêm tính năng mới

### Ví dụ 1: Tạo component mới

```javascript
// src/components/MyNewComponent.jsx
import './MyNewComponent.css';

function MyNewComponent({ prop1, prop2 }) {
  return <div className="p-4 bg-white rounded-lg">{prop1}</div>;
}

export default MyNewComponent;
```

### Ví dụ 2: Sử dụng ChatContext

```javascript
import { useChatContext } from '@/context/ChatContext';

function MyComponent() {
  const { chats, currentChat, addMessage } = useChatContext();

  return (
    <div>
      {chats.map((chat) => (
        <div key={chat.id}>{chat.name}</div>
      ))}
    </div>
  );
}
```

### Ví dụ 3: Gọi API

```javascript
import { get, post } from '@/utils/api';

async function loadChats() {
  try {
    const data = await get('/api/chats');
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## Styling với TailwindCSS

### Utility Classes

```jsx
// Padding
<div className="p-4">Padding 4</div>

// Margin
<div className="mb-2 mt-4">Margin</div>

// Background & Text
<div className="bg-blue-500 text-white">Blue</div>

// Responsive
<div className="w-full md:w-1/2 lg:w-1/3">Responsive</div>

// Flexbox
<div className="flex items-center justify-between">Flex</div>

// Hover & Active states
<button className="hover:bg-blue-600 active:bg-blue-700">Button</button>
```

### Custom Components Classes

Sử dụng custom classes từ `src/index.css`:

```jsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<input className="input-field" />
<div className="glass-effect">Glass Effect</div>
```

## Debugging

### React DevTools

1. Cài extension React DevTools
2. Inspect components
3. Xem props & state

### Network Tab

1. Mở DevTools (F12)
2. Xem Network tab
3. Kiểm tra API requests

### Console

```javascript
// Debug messages
console.log('Value:', value);
console.error('Error:', error);
console.warn('Warning:', warning);
```

## Git Workflow

```bash
# Tạo feature branch
git checkout -b feature/my-feature

# Commit changes
git commit -m "Add my feature"

# Push lên remote
git push origin feature/my-feature

# Tạo Pull Request trên GitHub
```

### Commit Message Convention

```
feat: Add new feature
fix: Fix bug
refactor: Refactor code
style: Update styles
docs: Update documentation
test: Add tests
chore: Update dependencies
```

## Common Tasks

### Thêm authentication

```javascript
// src/context/AuthContext.jsx
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);
```

### Thêm routing

```javascript
// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat/:id" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Thêm modal

```javascript
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
```

## Performance Tips

1. **Lazy loading**

   ```javascript
   const MyComponent = lazy(() => import('./MyComponent'));
   ```

2. **Memoization**

   ```javascript
   const memoizedValue = useMemo(() => calculation, [deps]);
   const memoizedCallback = useCallback(() => {}, [deps]);
   ```

3. **Code splitting** - Vite auto handles này

## Troubleshooting

### Port 3000 bị chiếm

```bash
# Thay đổi port trong vite.config.js
server: {
  port: 3001
}
```

### Dependencies error

```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

### Cache issue

```bash
# Clear cache
npm cache clean --force
```

## Resources

- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Docs](https://vitejs.dev)
- [React Icons](https://react-icons.github.io/react-icons)

## Support

Nếu gặp vấn đề:

1. Kiểm tra console (F12)
2. Xem network requests
3. Kiểm tra git status
4. Tìm trong docs

---

Happy coding! 🎉
