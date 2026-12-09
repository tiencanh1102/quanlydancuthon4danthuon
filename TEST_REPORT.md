# Báo cáo kiểm thử V3.3.0

## Đã kiểm tra trong môi trường build
- `node --check` cho JavaScript nhúng trong `index.html`.
- `node --check` cho Apps Script backend, Cloudflare Function và `import-xlsx.js`.
- Kiểm tra nội dung giao diện có form login submit/Enter, combined login response, icon thùng rác, công tắc iOS tổng thể, các khu vực quản trị và hàm chuyển Nhật ký/Kho khôi phục.
- Kiểm tra cache Service Worker đổi từ V3.2.0 sang V3.3.0 để trình duyệt tải lại giao diện mới.
- Kiểm tra Apps Script có cache khởi tạo schema để tránh chạy `init()` ở mọi request; login trả dữ liệu ban đầu cùng token trong một phản hồi.

## Chưa thể kiểm thử ở môi trường build
- Không có quyền truy cập deployment GitHub/Cloudflare và Google Sheets production của người dùng.
- Chưa đo thời gian đăng nhập thực tế trên dữ liệu thật. Login chỉ còn một request thay vì login rồi pull; thời gian đọc bảng vẫn tùy số dòng và tốc độ Apps Script.
- Chưa xác nhận quyền Drive, tài khoản thực tế, phục hồi sau xóa trên bảng production.
- Chưa chạy kiểm thử giao diện tự động trên các thiết bị vật lý.

## Kiểm tra bắt buộc sau deploy
1. Đăng nhập admin bằng Enter; kiểm tra tải dữ liệu, không tạo request push rỗng.
2. Vào ⚙ Cài đặt, xác nhận thấy Quản lý tài khoản, Nhật ký & khôi phục.
3. Sửa một thành viên rồi kiểm tra nhật ký có bản trước/sau.
4. Xóa thử thành viên trên bản sao dữ liệu, kiểm tra Kho khôi phục và khôi phục.
5. Thêm một cột, nhập dữ liệu, dùng icon thùng rác xóa và xác nhận chỉ cột của hộ đó bị xóa.
6. Kiểm tra desktop có sidebar trái, mobile có tab dưới cùng.
