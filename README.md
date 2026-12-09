# Quản lý dân cư thôn — phiên bản chuyển đổi 1.0

## Thành phần
- `index.html`: giao diện PWA, 4 tab Tổng quan / Dữ liệu / Tổng hợp / Ghi chú; Cài đặt ở khu vực cấu hình.
- `api.js`: Cloudflare Pages Function `/api`, proxy tới Apps Script. Ưu tiên biến môi trường `GAS_URL`; URL dự phòng được mã hóa ở phía server.
- `Code_AppsScript_QuanLyDanCu.js`: backend tạo các sheet `Ho_Gia_Dinh`, `Ghi_Chu`, `Cau_Hinh`, `Tai_Khoan`.
- `manifest.json`, `sw.js`, `version.json`: PWA và cache.

## Triển khai
1. Tạo một Google Sheet mới dùng riêng cho dữ liệu dân cư.
2. Mở Extensions → Apps Script, dán toàn bộ `Code_AppsScript_QuanLyDanCu.js`, lưu.
3. Deploy → New deployment → Web app; Execute as: Me; Who has access: Anyone. Sao chép URL `/exec`.
4. Trong Cloudflare Pages, đặt biến `GAS_URL` bằng URL triển khai ở bước 3. Tệp `api.js` có URL dự phòng mã hóa theo URL do người dùng cung cấp, nhưng nên dùng biến môi trường.
5. Đặt `index.html`, `api.js` (đúng vị trí Pages Function `functions/api.js`), `manifest.json`, `sw.js`, `version.json` lên GitHub/Cloudflare Pages.
6. Lần đầu truy cập, đăng nhập `admin` / `123456`, sau đó đổi mật khẩu ngay. Mật khẩu được lưu dạng SHA-256 trong sheet tài khoản.

## Lưu ý quan trọng
- Nên tạo Google Sheet mới; không chạy script này trên bảng tính nhà trọ V32 vì script tạo cấu trúc dân cư riêng.
- Google Sheets lưu CCCD và số điện thoại dưới dạng văn bản để giữ số 0 đầu.
- Ảnh CCCD cần điền link thư mục Drive tại Cài đặt và cấp quyền Drive cho Apps Script. Tệp ảnh sẽ được đặt trong thư mục `[Tên chủ hộ - Mã hộ]` và đặt tên `[Họ tên]_[Số CCCD].jpg`.
- Mã hóa Base64 chỉ che URL khỏi việc đọc trực tiếp trong tệp; không phải biện pháp bảo mật. Người có quyền quản trị Cloudflare/Apps Script vẫn có thể xem đích API. Bảo vệ thật sự nằm ở quyền truy cập và xác thực.
- Bản chuyển đổi này không tự nhập dữ liệu phòng trọ cũ; cần bắt đầu bằng dữ liệu dân cư mới.
