# Nha khoa Nét Việt (Next.js)

Gói này có sẵn mã nguồn, nội dung, CSS và font. **Chưa có ảnh**: ảnh nằm trong thư mục `_assets\img`
(hoặc `assets\img`) trên máy bạn. Cần Node.js 20.9 trở lên.

## Bước 1: đưa ảnh vào, chọn một trong hai cách

### Cách A: GitHub Desktop (khuyên dùng)

    npm install
    npm run assets -- "C:\duong\dan\_assets"

Ảnh được chép vào `public/assets/img`. Sau đó Commit và Push bằng GitHub Desktop.

### Cách B: Upload trên web GitHub

    npm install
    npm run pack -- "C:\duong\dan\_assets"

Lệnh tạo thư mục `assets-zip` gồm các file zip, mỗi file khoảng 20 MB trở xuống.

1. Add file → Upload files, kéo toàn bộ mã nguồn vào (trừ `node_modules`, `.next`, `public/assets/img`).
2. Tải thư mục `assets-zip` lên. Nếu nặng, mỗi lần kéo vài file rồi Commit.

Vercel tự giải nén khi build.

## Bước 2: Vercel

Add New → Project → chọn repo → Deploy, giữ mặc định (Framework: Next.js).
`package.json` phải nằm ở thư mục gốc của repo.

Nếu thiếu ảnh, build vẫn chạy, log ghi số ảnh có được và tạo danh sách `anh-con-thieu.txt`.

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
