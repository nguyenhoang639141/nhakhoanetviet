# Nha khoa Nét Việt (Next.js)

Thư mục `_assets` trên máy bạn chứa ảnh, CSS và JavaScript. Thiếu nó, website không có giao diện.
Chọn **một trong hai cách** dưới đây.

## Cách A: GitHub Desktop (khuyên dùng)

    npm install
    npm run assets -- "C:\duong\dan\_assets"

Sau đó Commit và Push bằng GitHub Desktop (không giới hạn số file).

## Cách B: Upload trên web GitHub

    npm install
    npm run pack -- "C:\duong\dan\_assets"

Lệnh tạo thư mục `assets-zip` gồm vài file zip, mỗi file khoảng 20 MB trở xuống.

1. Trên GitHub: Add file → Upload files, kéo toàn bộ mã nguồn vào (trừ `node_modules`, `.next`, `public/assets`).
2. Tải `assets-zip` lên. Nếu tổng dung lượng lớn, mỗi lần chỉ kéo vài file zip rồi Commit.
   File phải nằm đúng trong thư mục `assets-zip`.

Vercel tự giải nén khi build.

## Vercel

Add New → Project → chọn repo → Deploy, giữ cấu hình mặc định (Framework: Next.js).

## Chạy thử trên máy

    npm run dev

Mở http://localhost:3000

## Cấu trúc

| Muốn sửa | File |
| --- | --- |
| Menu đầu trang | `components/Header.jsx` |
| Chân trang | `components/Footer.jsx` |
| Nội dung từng trang | `content/main.json` (tìm theo tên trang) |
| Cột trái, cột phải, bài liên quan | `content/shared.json` |
| Tiêu đề trang, danh sách trang | `content/pages.json` |

Thêm trang mới: thêm một mục vào `content/pages.json` và một mục cùng `key` vào `content/main.json`.
Danh sách tìm kiếm nằm ở `public/search-index.json`.
