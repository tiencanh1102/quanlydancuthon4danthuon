# Quản lý dân cư thôn V3.3.0

## Kiến trúc
GitHub → Cloudflare Pages (+ Pages Function `/api`) → Google Apps Script Web App → Google Sheets.
Ứng dụng là responsive web/PWA, dùng chung cho điện thoại và máy tính.

## Cập nhật
1. Sao lưu Google Sheets.
2. Thay mã Apps Script bằng `Code_AppsScript_QuanLyDanCu.js`, lưu và triển khai lại Web App (thực thi với tư cách chủ sở hữu, quyền truy cập phù hợp cấu hình của bạn).
3. Thay toàn bộ nội dung repository GitHub bằng nội dung thư mục V3.3.0, giữ nguyên `functions/api.js`.
4. Kiểm tra biến Cloudflare `GAS_URL` vẫn trỏ tới URL Apps Script mới nhất.
5. Chờ Pages deploy thành công. Đóng hẳn PWA/trình duyệt trên điện thoại, mở lại; cache Service Worker đã đổi tên `quan-ly-dan-cu-v3.3.0`.

## Đăng nhập
Màn hình đăng nhập chấp nhận Enter để gửi. V3.3.0 gộp login và lần tải dữ liệu đầu tiên trong một request. Nếu tài khoản đúng nhưng dữ liệu lớn, thời gian đọc Google Sheets vẫn phụ thuộc kích thước bảng và độ trễ Apps Script.

## Vị trí các chức năng quản trị
Đăng nhập bằng tài khoản admin → bấm ⚙ Cài đặt → kéo xuống:
- Quản lý tài khoản thành viên: tạo/sửa/xóa tài khoản, thời hạn, quyền theo hộ và trường dữ liệu.
- Nhật ký & khôi phục dữ liệu: chọn Nhật ký thao tác hoặc Kho khôi phục.
Các khu vực này chỉ hiển thị với role `admin`.

## Cột tùy chỉnh
Trong tab Dữ liệu, ở cuối hàng tiêu đề của từng hộ:
- `＋`: thêm cột riêng cho hộ đó.
- `🗑`: chọn tên cột cần xóa; hệ thống hỏi xác nhận trước khi xóa cột và giá trị của cột trong hộ đó.

## Kiểm thử
Xem `TEST_REPORT.md`. Kiểm thử cú pháp và kiểm tra tĩnh không thay thế việc deploy và thử trên Google Sheets/Cloudflare thật.
