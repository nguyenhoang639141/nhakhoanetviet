# Nha khoa Nét Việt (Next.js)

## 1. Chép thư mục ảnh (bắt buộc)

Thư mục `_assets` trên máy bạn chứa cả ảnh, CSS và JavaScript. Thiếu nó, website sẽ không có giao diện.

Mở terminal tại thư mục dự án, chạy (thay bằng đường dẫn thật của bạn):

    npm run assets -- "C:\duong\dan\toi\_assets"

Lệnh này chép sang `public/assets`, tự đổi `_assets/` thành `assets/` trong CSS/JS và liệt kê file còn thiếu.
Lệnh không cần `npm install`, chỉ cần máy có Node.js.

## 2. Chạy thử trên máy

    npm install
    npm run dev

Mở http://localhost:3000

## 3. Đưa lên GitHub và Vercel

- Dùng **GitHub Desktop** hoặc lệnh `git`. Đừng kéo thả trên web GitHub vì mỗi lần chỉ được 100 file.
- Nhớ kiểm tra `public/assets` đã được commit cùng.
- Trên Vercel: Add New → Project → chọn repo → Deploy. Giữ nguyên cấu hình mặc định (Framework: Next.js).

## Cấu trúc

| Muốn sửa | File |
| --- | --- |
| Menu đầu trang | `components/Header.jsx` |
| Chân trang | `components/Footer.jsx` |
| Nội dung từng trang | `content/main/<tên-trang>.html` |
| Cột trái, cột phải, bài liên quan | `content/shared/*.html` (tên file tra trong `content/pages.json`) |
| Tiêu đề trang, danh sách trang | `content/pages.json` |

Thêm trang mới: thêm một mục vào `content/pages.json` và tạo file `content/main/<key>.html`.
Danh sách tìm kiếm nằm ở `public/search-index.json`.
