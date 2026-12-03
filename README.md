# 🚀 Ngoc Thang — Portfolio

Portfolio cá nhân của **Ngoc Thang**, một Full-Stack Web Developer. Trang web mang trải nghiệm 3D tương tác: bàn phím cơ 3D với mỗi phím là một kỹ năng, thẻ tên đeo dây 3D có vật lý kéo–thả, cùng hiệu ứng chuyển động mượt và giao diện sáng/tối.

🔗 **Live:** https://ngocthang.site

## ✨ Tính năng

- **Bàn phím 3D tương tác** — dựng bằng Spline + GSAP ScrollTrigger; rê chuột hoặc bấm vào từng keycap để xem kỹ năng.
- **Thẻ tên đeo dây 3D** — làm bằng Three.js, có vật lý kéo–thả, lật thẻ và phóng to.
- **Chuyển động mượt** — GSAP, Framer Motion và Lenis smooth scroll.
- **Nền vũ trụ** — hiệu ứng particles trên nền tối.
- **Responsive** — tối ưu cho cả desktop và mobile.
- **Form liên hệ** — gửi email qua Resend, có kiểm tra dữ liệu (Zod), giới hạn tần suất và bẫy bot.

## 🛠️ Công nghệ

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Aceternity UI
- **3D & Animation:** Spline, Three.js, GSAP, Framer Motion, Lenis
- **Khác:** Resend, Socket.IO, Zod

## 🚀 Chạy dự án

### Yêu cầu

- Node.js (v18+)
- npm

### Cài đặt

1. Clone repository:

    ```bash
    git clone https://github.com/lavang390-max/portfolio.git
    cd portfolio
    ```

2. Cài dependencies:

    ```bash
    npm install
    ```

3. (Tuỳ chọn) Tạo file `.env.local` để bật các dịch vụ:

    ```bash
    # Gửi email từ form liên hệ (không có thì form chạy ở chế độ demo)
    RESEND_API_KEY=your_resend_key

    # Con trỏ realtime của khách (tuỳ chọn)
    NEXT_PUBLIC_WS_URL=your_socket_server_url

    # Thống kê Umami (tuỳ chọn)
    UMAMI_DOMAIN=your_umami_script_url
    UMAMI_SITE_ID=your_site_id
    ```

4. Chạy server phát triển:

    ```bash
    npm run dev
    ```

5. Mở [http://localhost:3000](http://localhost:3000) để xem.

## 🚀 Deploy

Trang được deploy trên Vercel. Để tự deploy: push code lên GitHub, kết nối repo với Vercel và cấu hình các biến môi trường ở trên.

## 🙏 Ghi công

Giao diện ban đầu dựa trên template portfolio mã nguồn mở của [Naresh Khatri](https://github.com/Naresh-Khatri/Portfolio) (giấy phép MIT), sau đó được chỉnh sửa và phát triển lại.

## 📄 License

Mã nguồn mở theo [giấy phép MIT](LICENSE).
