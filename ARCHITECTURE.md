# 🏗️ Kiến trúc Frame Stream Chat

## Tổng quan

Frame Stream Chat được thiết kế với kiến trúc modular, scalable, và dễ bảo trì.

```
┌─────────────────────────────────────────────────┐
│           Browser / User Interface              │
│                 (React App)                     │
└─────────────────────────────────────────────────┘
           │                           │
           ▼                           ▼
    ┌──────────────┐          ┌─────────────────┐
    │   Components │          │    Context      │
    │              │          │   Management    │
    │  - Sidebar   │◄────────►│                 │
    │  - ChatWnd   │          │  - ChatContext  │
    │  - Messages  │          │  - useChat Hook │
    └──────────────┘          └─────────────────┘
           │
           ▼
    ┌──────────────────────────────────────────┐
    │        Custom Hooks & Utils              │
    │                                          │
    │  - useForm, useFetch, useStorage    │
    │  - API client functions             │
    │  - Date/String utilities            │
    │  - Validation helpers               │
    └──────────────────────────────────────┘
           │
           ▼
    ┌──────────────────────────────────────────┐
    │        Styling & Design System           │
    │                                          │
    │  - TailwindCSS                      │
    │  - Custom utilities                 │
    │  - Animations                       │
    │  - Responsive design                │
    └──────────────────────────────────────┘
           │
           ▼
    ┌──────────────────────────────────────────┐
    │         API / Backend Integration        │
    │                                          │
    │  - HTTP requests (Fetch/Axios)      │
    │  - WebSocket (ready)                │
    │  - Error handling                   │
    └──────────────────────────────────────┘
```

## Component Hierarchy

```
App
├── Sidebar
│   ├── SearchBar
│   └── ChatList
│       └── ChatItem (multiple)
│
└── ChatWindow
    ├── ChatHeader
    ├── MessageList
    │   └── Message (multiple)
    └── MessageInput
```

## Data Flow

### State Management Flow

```
User Action
    │
    ▼
Component (State)
    │
    ▼
ChatContext (Global)
    │
    ├── Custom Hooks (useForm, useFetch, etc)
    │
    ▼
API Client (api.js)
    │
    ▼
Backend / Server
```

### Message Send Flow

```
User types message
    │
    ▼
MessageInput component
    │
    ▼
handleSendMessage()
    │
    ├── API call: POST /api/messages
    │
    ▼
addMessage() - ChatContext
    │
    ▼
MessageList re-renders
    │
    ▼
New Message appears
```

## File Organization

```
src/
│
├── components/          ← UI Components
│   ├── Sidebar.jsx
│   ├── ChatWindow.jsx
│   ├── ChatHeader.jsx
│   ├── MessageList.jsx
│   ├── Message.jsx
│   ├── MessageInput.jsx
│   └── SearchBar.jsx
│
├── context/            ← State Management
│   └── ChatContext.jsx
│
├── hooks/             ← Custom Hooks
│   └── useCustom.js
│
├── utils/             ← Utility Functions
│   ├── api.js
│   ├── dateUtils.js
│   └── helpers.js
│
├── constants/         ← Constants
│   └── index.js
│
├── mocks/            ← Test Data
│   └── data.js
│
├── layouts/          ← Layout Components
│   └── MainLayout.jsx
│
├── App.jsx           ← Root Component
├── main.jsx          ← Entry Point
└── index.css         ← Global Styles
```

## Pattern & Best Practices

### 1. Component Pattern

```javascript
// Functional component with hooks
function MyComponent({ prop1, prop2 }) {
  const [state, setState] = useState(initialValue);

  const handleAction = useCallback(() => {
    // action
  }, [dependencies]);

  return <div className="styles">{/* JSX */}</div>;
}

export default MyComponent;
```

### 2. Context Pattern

```javascript
// Create context
const MyContext = createContext();

// Provider component
export const MyProvider = ({ children }) => {
  const [state, setState] = useState();

  const value = { state, setState };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

// Custom hook
export const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
};
```

### 3. Utility Function Pattern

```javascript
// Focused, single responsibility
export const functionName = (param1, param2) => {
  // implementation
  return result;
};

// Async utility
export const asyncFunction = async (url, options) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Error');
    return await response.json();
  } catch (error) {
    throw error;
  }
};
```

### 4. Hook Pattern

```javascript
// Custom hook
export const useMyHook = (initialValue) => {
  const [state, setState] = useState(initialValue);

  const action = useCallback(() => {
    // action
  }, [dependencies]);

  return { state, action };
};
```

## Styling Architecture

### Tailwind CSS + Custom Utilities

```
index.css
├── @tailwind base
├── @tailwind components
│   ├── .glass-effect
│   ├── .btn-primary
│   ├── .btn-secondary
│   └── .input-field
└── @tailwind utilities
```

### Responsive Design Strategy

```
Mobile First:
├── 640px  (sm)
├── 768px  (md)
├── 1024px (lg)
├── 1280px (xl)
└── 1536px (2xl)

Usage: className="w-full md:w-1/2 lg:w-1/3"
```

## Performance Optimization

### Code Splitting

- Vite tự động handle
- Components có thể lazy load nếu cần

### Memoization

```javascript
// Memoize expensive calculations
const memoValue = useMemo(() => expensiveCalc(), [deps]);

// Memoize callbacks
const memoCallback = useCallback(() => {}, [deps]);

// Memoize components
const MemoComponent = React.memo(Component);
```

### Bundle Optimization

```bash
npm run build
# Vite sẽ tự động:
# - Minify code
# - Tree-shake unused code
# - Optimize images
# - Split code into chunks
```

## Integration Points

### Backend Integration

```javascript
// Example: Connect to API
import { get, post } from '@/utils/api';

// Load chats
const loadChats = async () => {
  const data = await get('/api/chats');
  setChatContext(data);
};

// Send message
const sendMessage = async (message) => {
  await post('/api/messages', { text: message });
};
```

### WebSocket Ready

```javascript
// Placeholder for WebSocket integration
const connectWebSocket = () => {
  const ws = new WebSocket('ws://localhost:3001');

  ws.onmessage = (event) => {
    // Handle real-time message
  };
};
```

## Scalability Considerations

### Adding Features

1. **New Component**
   - Tạo file trong `src/components/`
   - Thêm logic và styling
   - Import trong parent

2. **New Context**
   - Tạo file trong `src/context/`
   - Tạo provider component
   - Tạo custom hook

3. **New Utilities**
   - Tạo file trong `src/utils/`
   - Export functions
   - Import khi cần

4. **New API Endpoints**
   - Thêm vào `constants/index.js`
   - Sử dụng API client functions

## Testing Strategy (Ready to implement)

```javascript
// Unit test
test('Message component renders', () => {
  render(<Message message={mockMessage} />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});

// Integration test
test('Chat flow works', () => {
  render(<ChatWindow />);
  // User interactions
});
```

## Deployment Architecture

```
Local Development
    │
    ├─► npm run dev (Port 3000)
    │
    ├─► Build: npm run build
    │   └─► dist/ folder
    │
    └─► Deploy to:
        ├── Vercel
        ├── Netlify
        ├── GitHub Pages
        └── Your own server
```

## Security Considerations

- ✅ Input validation
- ✅ XSS prevention (React built-in)
- ✅ CSRF protection (add when backend ready)
- ✅ Environment variables for secrets
- ✅ HTTPS for production

---

**Kiến trúc này đảm bảo dự án dễ mở rộng, bảo trì, và phát triển.**
