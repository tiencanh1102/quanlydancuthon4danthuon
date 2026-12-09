# CHANGELOG V3.3.0

- Đổi màn hình đăng nhập thành form: nhấn Enter sau khi nhập mật khẩu sẽ gửi đăng nhập; có trạng thái đang đăng nhập và khóa nút tránh gửi lặp.
- Tối ưu Apps Script: chỉ khởi tạo/kiểm tra cấu trúc Sheets theo cache tối đa 6 giờ thay vì chạy init ở mọi request.
- Gộp đăng nhập và tải dữ liệu đầu tiên trong cùng một request API để bỏ lượt gọi pull ngay sau login.
- Làm rõ khu vực quản trị: quản lý tài khoản; Nhật ký & khôi phục có nút chuyển riêng giữa nhật ký và kho khôi phục.
- Thay nút trừ xóa cột bằng icon thùng rác cạnh nút thêm cột.
- Thay nhãn điều khiển mở/thu gọn tất cả hộ bằng công tắc iOS; công tắc từng hộ vẫn giữ nguyên.
- Tăng cache version Service Worker lên V3.3.0 để buộc thiết bị nhận giao diện mới sau deploy.
- Giữ layout desktop sidebar trái và mobile bottom navigation.
