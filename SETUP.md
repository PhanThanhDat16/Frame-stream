# 📋 Hướng dẫn Setup Chi Tiết

## ✅ Yêu cầu hệ thống

- **Node.js**: >= 16.0.0 (Khuyến cáo: >= 18.0.0)
- **npm**: >= 8.0.0 hoặc **yarn** >= 3.0.0
- **Git**: >= 2.20.0
- **RAM**: Tối thiểu 4GB
- **Disk**: Tối thiểu 1GB

## 🚀 Bước 1: Chuẩn bị

### Windows

```bash
# Kiểm tra Node.js và npm
node --version
npm --version

# Cập nhật npm nếu cần
npm install -g npm@latest
```

### macOS/Linux

```bash
# Nếu chưa cài Node.js
brew install node

# Kiểm tra
node --version
npm --version
```

## 🔧 Bước 2: Setup Project

### Clone repository

```bash
# Nếu có Git
git clone <repo-url>
cd frame-stream

# Nếu không có Git, extract ZIP file vào thư mục frame-stream
cd frame-stream
```

### Khởi tạo Git (nếu chưa có)

```bash
git init
git add .
git commit -m "Initial commit"
```

### Cài đặt dependencies

```bash
npm install
```

Điều này sẽ:

- Tải xuống tất cả packages từ npm
- Tạo folder `node_modules/`
- Tạo file `package-lock.json`

## 🎯 Bước 3: Development Setup

### Tạo .env file

```bash
# Từ .env.example
cp .env.example .env

# Hoặc tạo .env và thêm:
# VITE_API_BASE_URL=http://localhost:3001
# VITE_APP_NAME=Frame Stream Chat
```

### Khởi chạy development server

```bash
npm run dev
```

**Output:**

```
  VITE v4.4.5  ready in 523 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### Mở trong trình duyệt

- Mở browser
- Truy cập: `http://localhost:3000`
- Ứng dụng sẽ tự động reload khi bạn sửa code

## 📂 Bước 4: Cấu trúc thư mục (Kiểm tra)

```
frame-stream/
├── src/
│   ├── components/      ✅ 7 components
│   ├── context/         ✅ ChatContext
│   ├── hooks/          ✅ Custom hooks
│   ├── utils/          ✅ API, date, helpers
│   ├── constants/      ✅ App constants
│   ├── mocks/          ✅ Mock data
│   ├── layouts/        ✅ Layout components
│   ├── App.jsx         ✅
│   ├── main.jsx        ✅
│   └── index.css       ✅
├── node_modules/       ✅ Dependencies
├── package.json        ✅
├── vite.config.js      ✅
├── tailwind.config.js  ✅
├── postcss.config.js   ✅
├── .eslintrc.json      ✅
├── .env.example        ✅
├── .gitignore          ✅
├── index.html          ✅
├── README.md           ✅
├── DEVELOPER_GUIDE.md  ✅
├── PROJECT_STRUCTURE.md ✅
└── SETUP.md            ✅
```

## 🔨 Bước 5: Common Tasks

### Cài thêm package

```bash
npm install package-name
npm install -D package-name-dev  # Dev dependency
```

### Cập nhật packages

```bash
npm update
```

### Tìm lỗi dependencies

```bash
npm audit
npm audit fix
```

### Xóa cache

```bash
npm cache clean --force
```

## 📦 Bước 6: Build & Deployment

### Build production

```bash
npm run build
```

Tạo folder `dist/` chứa files đã optimize

### Preview build

```bash
npm run preview
```

Test build production locally

### Publish build

```bash
# Option 1: GitHub Pages
npm run build
# Upload dist/ folder

# Option 2: Vercel
npm i -g vercel
vercel

# Option 3: Netlify
npm run build
# Drag & drop dist/ vào Netlify
```

## 🐛 Troubleshooting

### 1. Port 3000 đang được sử dụng

```bash
# Tìm process chiếm port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill process (Unix)
kill -9 <PID>

# Hoặc thay đổi port trong vite.config.js
# server: { port: 3001 }
```

### 2. Error khi npm install

```bash
# Xóa và cài lại
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

# Hoặc dùng yarn
yarn install
```

### 3. React not recognized

```bash
# Cập nhật React
npm install react@latest react-dom@latest
```

### 4. Tailwind CSS không hoạt động

```bash
# Rebuild Tailwind
npm run dev  # Nó sẽ rebuild

# Hoặc xóa cache
rm -rf .next node_modules/.cache
npm run dev
```

### 5. Git error

```bash
# Setup Git config
git config user.email "you@example.com"
git config user.name "Your Name"

# Global setup
git config --global user.email "you@example.com"
git config --global user.name "Your Name"
```

## 📊 Kiểm tra Performance

### Build size

```bash
npm run build
# Kiểm tra folder dist/
```

### Network speed

Mở DevTools (F12) → Network tab

### React profiler

- DevTools → Profiler tab
- Record khi người dùng interact

## 🔐 Security Checklist

- ✅ Không commit `.env` file
- ✅ Không lưu password trong code
- ✅ Update dependencies thường xuyên
- ✅ Sử dụng HTTPS khi deploy
- ✅ Enable CORS nếu cần

## 📚 Tài liệu hữu ích

- [Node.js Docs](https://nodejs.org/docs/)
- [npm Docs](https://docs.npmjs.com/)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 📞 Support

### Khi gặp lỗi

1. Kiểm tra console (F12)
2. Xem error message
3. Search lỗi trên Google
4. Kiểm tra docs

### Tham khảo

- Xem [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)
- Xem [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

---

**Bạn đã sẵn sàng để phát triển! 🎉**

Chúc vui vẻ với Frame Stream Chat project!
