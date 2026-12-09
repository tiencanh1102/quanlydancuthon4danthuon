# Quản lý dân cư thôn — V2.0

## Các cập nhật V2
- Đã bỏ trường Số nhà và Xóm/Ngõ trong hộ gia đình.
- Quan hệ thân nhân chi tiết: Con trai, Con gái, Con dâu, Con rể; Cháu trai nội, Cháu gái nội, Cháu trai ngoại, Cháu gái ngoại.
- Nhập Excel `.xlsx`, `.xls`, `.csv`; tự gom các dòng có cùng **Mã hộ** thành một hộ. Nếu Mã hộ đã có, các thành viên nhập thêm được nối vào hộ đó.
- Bỏ nút Thêm hộ ở Tổng quan; vẫn có thể tạo hộ trong tab Dữ liệu.
- Thêm tab Tạm trú độc lập với các trường: họ tên, ngày sinh, căn cước, ngày cấp, nơi thường trú, nơi đăng ký tạm trú, chỗ ở hiện tại, thời gian từ ngày/đến ngày.
- Cài đặt đồng bộ ảnh và thông tin hệ thống được gom vào một vùng thu gọn bằng công tắc kiểu iOS.
- Quản lý tài khoản: tạo, sửa vai trò, đặt lại mật khẩu, khóa/xóa tài khoản; tài khoản Chỉ xem được chọn các trường hộ gia đình được phép xem. Trưởng khu quản trị tài khoản.
- Tự chuyển cấu trúc dữ liệu V1 cũ sang cột V2 khi chạy lần đầu; dữ liệu số căn cước được giữ dạng văn bản.

## Cột Excel để nhập
File Excel cần có hàng tiêu đề. Các tiêu đề nhận diện phổ biến:
- Bắt buộc: `Mã hộ`, `Họ tên` (hoặc `Họ và tên`).
- Nên có: `Tên chủ hộ`, `Ngày sinh`, `Giới tính`, `CCCD`, `Ngày cấp`, `Nơi cấp`, `Số điện thoại`, `Quan hệ`, `Tình trạng cư trú`, `Ghi chú`.
- Mỗi dòng là một thành viên. Các dòng trùng Mã hộ được tự động gộp vào cùng hộ.
- Với cột CCCD, nên định dạng Excel là **Text** trước khi nhập để giữ số 0 đầu. Nếu Excel đã chuyển thành số, ứng dụng sẽ đệm đủ 12 chữ số khi giá trị còn khôi phục được.
- Nếu hộ có cột Quan hệ, đặt một dòng là `Chủ hộ` để tự xác định tên chủ hộ; hoặc dùng cột `Tên chủ hộ` lặp trên các dòng.

## Cài đặt
1. Tạo một Google Spreadsheet mới (hoặc dùng bảng dữ liệu V1 đang chạy; backend có chuyển đổi cấu trúc hộ gia đình V1).
2. Mở Extensions → Apps Script, thay mã bằng `Code_AppsScript_QuanLyDanCu.js`.
3. Deploy → New deployment → Web app; Execute as: Me; Who has access: Anyone.
4. Cloudflare Pages: đặt biến môi trường `GAS_URL` bằng URL Web App. Đưa `functions/api.js` vào thư mục `functions/api.js` của dự án Pages.
5. Deploy lại Cloudflare Pages.
6. Đăng nhập lần đầu `admin` / `123456`, đổi mật khẩu ngay.
7. Khi có thư mục Drive ảnh CCCD, mở Cài đặt, bật công tắc, dán link thư mục và lưu.

## Phân quyền
- `admin`: Trưởng khu, toàn quyền và quản lý tài khoản.
- `viewer`: chỉ xem; các trường được chọn mới được máy chủ gửi về trình duyệt.
- `editor`: được chỉnh sửa dữ liệu. Quyền chọn trường chi tiết hiện áp dụng cho tài khoản Chỉ xem; tài khoản Editor có quyền xem toàn bộ hồ sơ.
- Tài khoản không phải admin không thể tạo/xóa tài khoản.

## Lưu ý
- Excel được đọc trong trình duyệt bằng thư viện SheetJS từ CDN, cần kết nối mạng khi nhập file.
- Không nên chia sẻ tài khoản Trưởng khu. Khi thu hồi người dùng, hãy khóa tài khoản trong danh sách quản lý.
- Kiểm tra lại dữ liệu sau khi chuyển từ V1 và trước khi nhập dữ liệu hàng loạt. Nên sao lưu Google Sheet trước khi cập nhật backend.
- Base64/ẩn URL không phải biện pháp bảo mật; bảo vệ dữ liệu thực tế bằng quyền truy cập Cloudflare, Google Apps Script và Google Drive.
