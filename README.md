# IT Translate — Web Dịch Tiếng Anh Chuyên Ngành CNTT

Ứng dụng web dịch hai chiều Anh ↔ Việt chuyên ngành IT theo phong cách Google Dịch, tích hợp sẵn **99 thuật ngữ IT cốt lõi**.

## Cấu trúc thư mục

```
it_translate_project/
├── index.html      # Giao diện chính
├── style.css       # Tùy chỉnh CSS, highlight thuật ngữ & animation
├── glossary.json   # Dữ liệu từ điển IT chuẩn JSON (dễ chỉnh sửa/bổ sung)
├── glossary.js     # Bản dữ liệu dự phòng khi mở trực tiếp file://
├── app.js          # Toàn bộ logic dịch, nhận diện IT, lưu lịch sử & chế độ tối
└── README.md       # Hướng dẫn sử dụng
```

## Cách chạy

1. **Chạy trực tiếp:** Mở file `index.html` bằng Chrome/Edge/Safari.
2. **Chạy qua VS Code Live Server (khuyên dùng khi sửa `glossary.json`):** Cài extension **Live Server** → chuột phải `index.html` → **Open with Live Server**.
3. **Đưa lên mạng để mở trên điện thoại:** Kéo thả cả thư mục `it_translate_project` vào **Netlify Drop** (`https://app.netlify.com/drop`) hoặc đẩy lên **GitHub Pages**.

## Cách thêm thuật ngữ mới

Mở `glossary.json` và thêm một object theo mẫu (sau đó cập nhật tương ứng trong `glossary.js` nếu bạn mở trực tiếp qua `file://`):

```json
{
  "en": "endpoint",
  "vi": "điểm cuối API",
  "pos": "n",
  "ipa": "/ˈend.pɔɪnt/",
  "cat": "Web",
  "note": "Địa chỉ URL cụ thể nhận request trong một API.",
  "exEn": "This API endpoint returns a JSON payload.",
  "exVi": "Điểm cuối API này trả về dữ liệu JSON."
}
```
