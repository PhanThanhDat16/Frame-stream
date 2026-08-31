# Frame Stream Chat

Một ứng dụng chat hiện đại được xây dựng bằng React + TailwindCSS.

## 🚀 Tính năng

- ✨ Giao diện người dùng hiện đại và thân thiện
- 💬 Hỗ trợ cuộc trò chuyện một-một
- 🎨 Thiết kế đẹp với TailwindCSS
- 📱 Responsive design - hoạt động trên mọi thiết bị
- 🔍 Tìm kiếm cuộc trò chuyện
- ⚡ Hiệu suất cao với React

## 📁 Cấu trúc dự án

```
frame-stream/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx              # Sidebar với danh sách chat
│   │   ├── ChatWindow.jsx           # Cửa sổ chat chính
│   │   ├── ChatHeader.jsx           # Header của chat
│   │   ├── MessageList.jsx          # Danh sách tin nhắn
│   │   ├── Message.jsx              # Component một tin nhắn
│   │   ├── MessageInput.jsx         # Input tin nhắn
│   │   └── SearchBar.jsx            # Thanh tìm kiếm
│   ├── App.jsx                      # Component chính
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Tailwind CSS
├── index.html                       # HTML chính
├── package.json                     # Dependencies
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind configuration
├── postcss.config.js                # PostCSS configuration
└── README.md
```

## 🛠️ Cài đặt

### Yêu cầu

- Node.js >= 16.0.0
- npm hoặc yarn

### Bước 1: Clone hoặc download dự án

```bash
cd frame-stream
```

### Bước 2: Cài đặt dependencies

```bash
npm install
```

Hoặc với yarn:

```bash
yarn install
```

## 🚀 Chạy dự án

### Development mode

```bash
npm run dev
```

Hoặc với yarn:

```bash
yarn dev
```

Ứng dụng sẽ tự động mở tại `http://localhost:3000`

### Build production

```bash
npm run build
```

### Preview build

```bash
npm run preview
```

## 📝 Cách sử dụng

1. **Khởi động server**: Chạy `npm run dev`
2. **Chọn cuộc trò chuyện**: Click vào một chat trong sidebar
3. **Gửi tin nhắn**: Gõ tin nhắn và nhấn Enter hoặc click nút gửi
4. **Tìm kiếm**: Sử dụng thanh tìm kiếm để tìm kiếm cuộc trò chuyện

## 🎨 Tùy chỉnh

- **Màu sắc**: Chỉnh sửa trong `tailwind.config.js`
- **Component**: Tất cả component nằm trong `src/components/`
- **Styles**: Custom CSS nằm trong `src/index.css`

## 📦 Công nghệ sử dụng

- **React** - UI library
- **Vite** - Build tool
- **TailwindCSS** - CSS framework
- **React Icons** - Icon library
- **React Router DOM** - Routing (sẵn sàng để sử dụng)
- **Axios** - HTTP client (sẵn sàng để sử dụng)

## 🔄 Quy trình phát triển

1. Tạo feature branch: `git checkout -b feature/your-feature`
2. Commit thay đổi: `git commit -m "Add your feature"`
3. Push lên repository: `git push origin feature/your-feature`
4. Tạo Pull Request

## 📝 Ghi chú

- Project được tổ chức modular - dễ dàng thêm tính năng mới
- Mỗi component có responsibility riêng
- Có sẵn tailwind utilities cho consistent styling

## 🤝 Hỗ trợ

Nếu gặp vấn đề, vui lòng kiểm tra:

1. Đã cài đặt Node.js phiên bản >= 16.0.0?
2. Đã chạy `npm install` chưa?
3. Port 3000 có bị chiếm không?

## 📄 License

MIT

---

**Happy Coding! 🎉**
