# Quản lý dân cư thôn — V3.1.0

## 1. Kiến trúc triển khai

Dùng một bộ mã nguồn web/PWA duy nhất cho máy tính, Android và iPhone:

- **GitHub**: lưu mã nguồn.
- **Cloudflare Pages**: phục vụ giao diện và Pages Function `/api` làm API trung gian.
- **Google Apps Script + Google Sheets**: API và nguồn dữ liệu chung.
- **Google Drive**: lưu ảnh căn cước theo thư mục hộ gia đình.

Không cần build APK riêng. Trên điện thoại có thể chọn “Thêm vào màn hình chính”. Giao diện tự co giãn cho màn hình điện thoại và máy tính.

## 2. Nội dung cập nhật V3.1

- Bỏ nhãn trạng thái bị lặp bên dưới trường Tình trạng cư trú.
- Chuyển thao tác ảnh CCCD sang cạnh trường Căn cước: biểu tượng kẹp giấy để đính kèm, biểu tượng xem khi đã có ảnh.
- Bỏ cột Ghi chú/Ảnh CCCD mặc định khỏi bảng. Ghi chú vẫn được giữ trong dữ liệu và chỉnh sửa trong cửa sổ Sửa thành viên.
- Mỗi hộ có nút `＋` cuối bảng để thêm cột tùy ý riêng cho hộ đó. Giá trị cột tùy ý được lưu cùng hồ sơ hộ và đồng bộ qua Google Sheets.
- Tab Tổng quan hiển thị toàn bộ hộ và thành viên đang khớp tìm kiếm, luôn mở rộng và chỉ đọc. Muốn sửa phải vào tab Dữ liệu.
- Tab Dữ liệu ở chế độ nối tiếp đánh số TT liên tục qua các hộ.
- Tab Tổng hợp có 4 bộ lọc độc lập: nhóm tuổi/tình trạng cư trú, giới tính, năm sinh và Đảng viên. Khi chọn nhiều điều kiện, hệ thống kết hợp đồng thời (AND).
- Nhóm tuổi gồm dưới 6, dưới 16, 18–27, 25–28, 60+, 70+, 80+, tạm trú và tạm vắng. Bộ lọc 25–28 được thêm theo hai con số trong yêu cầu; giữ nguyên 18–27 để không mất thống kê cũ.
- Xuất báo cáo Word `.doc` có thể mở bằng Microsoft Word và Excel `.xlsx` thực sự (không phải đổi đuôi CSV).
- Tạo tài khoản xem tạm thời theo số ngày. Hết hạn, máy chủ tự vô hiệu hóa tài khoản khi đăng nhập/kiểm tra phiên tiếp theo.
- Sửa hộ, xóa hộ, mở Cài đặt và lưu thông tin hệ thống yêu cầu xác thực mật khẩu quản trị viên ở máy chủ. Mã quản trị chính là mật khẩu của tài khoản `admin`.
- Cập nhật Service Worker cache lên V3.1.0 để thiết bị tải bản mới.

## 3. Định dạng Excel nhập dữ liệu

Chỉ nhận `.xlsx`, theo mẫu `Mau_Nhap_Ho_Gia_Dinh_V3.xlsx`. Mẫu dùng font Times New Roman và định dạng Text cho Số SKH, CCCD, điện thoại. Các cột chính theo ảnh mẫu:

1. Số SKH
2. TT
3. Chủ hộ
4. Họ và tên
5. Ngày tháng năm sinh
6. Giới tính
7. CCCD
8. Ngày cấp
9. Nơi cấp
10. Quan hệ
11. Số điện thoại
12. Tình trạng
13. Ghi chú

Mẫu có thêm cột tùy chọn `Đảng viên` (cột N), bộ nhập nhận các giá trị Có/Không; 13 cột đầu vẫn giữ nguyên thứ tự theo ảnh mẫu. Cùng Số SKH và cùng tên Chủ hộ được gom vào một hộ. Cùng Số SKH nhưng khác tên chủ hộ được cảnh báo và tách riêng. CCCD được giữ dạng chuỗi để không mất số 0 đầu.

## 4. Cấu trúc đưa lên GitHub

Đưa **toàn bộ nội dung** thư mục này vào thư mục gốc repository:

```text
/
  index.html
  import-xlsx.js
  Mau_Nhap_Ho_Gia_Dinh_V3.xlsx
  manifest.json
  sw.js
  version.json
  icon.svg
  api.js
  Code_AppsScript_QuanLyDanCu.js
  README.md
  /functions
    api.js
```

Không bỏ `import-xlsx.js`, file mẫu Excel hoặc thư mục `functions`.

## 5. Cập nhật Google Apps Script

1. Sao lưu Google Sheets hiện tại trước khi thay mã.
2. Mở Apps Script gắn với Google Sheets đang sử dụng.
3. Thay mã bằng `Code_AppsScript_QuanLyDanCu.js` trong gói V3.1.
4. Lưu dự án.
5. Chọn **Deploy → Manage deployments → Edit** (hoặc tạo deployment mới), loại **Web app**, Execute as **Me**, Who has access **Anyone**.
6. Nếu URL Web App thay đổi, cập nhật biến môi trường `GAS_URL` trong Cloudflare Pages.

Backend giữ tên các sheet `Ho_Gia_Dinh`, `Tam_Tru`, `Ghi_Chu`, `Cau_Hinh`, `Tai_Khoan`; bổ sung cột Đảng viên, JSON cột tùy ý và ngày hết hạn tài khoản. Hàm khởi tạo bổ sung các cột còn thiếu, không xóa sheet cũ. Dù vậy, phải sao lưu trước khi triển khai.

## 6. Cập nhật GitHub và Cloudflare

1. Giải nén ZIP V3.1.
2. Đưa toàn bộ tệp trong ZIP lên repository GitHub, giữ đúng đường dẫn `functions/api.js`.
3. Commit/push lên branch Cloudflare Pages đang theo dõi.
4. Trong Cloudflare Pages → Settings → Environment variables, kiểm tra biến `GAS_URL` trỏ đúng URL Apps Script Web App.
5. Chờ Pages deploy thành công rồi mở website.
6. Nếu điện thoại vẫn hiện giao diện cũ, đóng PWA và mở lại. Cache key đã đổi sang V3.1.0; có thể tải lại trang thêm một lần.

## 7. Tài khoản và xác thực quản trị

- Tài khoản khởi tạo nếu sheet `Tai_Khoan` chưa có tài khoản: `admin` / `123456`.
- Đổi mật khẩu mặc định ngay sau lần đăng nhập đầu tiên.
- Khi cần xác nhận thao tác quản trị, nhập mật khẩu hiện tại của tài khoản admin. Backend kiểm tra mật khẩu và cấp mã xác thực ngắn hạn 5 phút; thao tác sửa/xóa hộ và lưu cài đặt có kiểm tra lại grant ở máy chủ.
- Tài khoản thành viên có thể đặt số ngày sử dụng. Để trống hoặc 0 là không đặt thời hạn; hết hạn, máy chủ tự khóa ở lần kiểm tra phiên/API tiếp theo.
- Vai trò `viewer` chỉ nhận các trường được cấp quyền; `editor` được sửa dữ liệu thành viên. Quản lý tài khoản và cài đặt hệ thống dành cho `admin`.

## 8. Kiểm thử trong gói V3.1

Đã thực hiện kiểm tra tự động trong môi trường tạo mã:

- `node --check` cho JavaScript giao diện, bộ đọc XLSX, Apps Script và Cloudflare Function.
- Đọc thử file XLSX mẫu và workbook kiểm thử có 3 dòng; giữ nguyên CCCD `034170012037`.
- Kiểm tra gom nhóm: 3 thành viên được gom thành 2 hộ (2 + 1); trường Đảng viên Có/Không được nhận đúng.
- Tạo file báo cáo XLSX bằng chức năng xuất trong giao diện và mở lại bằng thư viện đọc Excel để xác nhận cấu trúc workbook, 8 cột và dữ liệu mẫu.
- Kiểm tra file mẫu có font Times New Roman; 13 cột theo mẫu; workbook mẫu được đọc đúng.

**Giới hạn:** môi trường tạo mã không được kết nối vào Google Sheets/Drive và Cloudflare thật của bạn, vì vậy không thể xác nhận đăng nhập, quyền Drive hoặc đồng bộ production. Sau khi deploy, thử trên bản sao Google Sheets trước khi cập nhật dữ liệu chính thức.
