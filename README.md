# Quản lý dân cư thôn — V3.0.0

## 1. Kiến trúc triển khai

Ứng dụng dùng một bộ mã nguồn web/PWA duy nhất cho máy tính, Android và iPhone:

- **GitHub**: lưu mã nguồn.
- **Cloudflare Pages**: xuất bản giao diện web/PWA và Pages Function `/api` làm lớp trung gian.
- **Google Apps Script + Google Sheets**: API và nguồn dữ liệu chung.
- **Google Drive**: lưu ảnh căn cước theo thư mục hộ gia đình.

Không cần build APK riêng. Trên điện thoại có thể dùng chức năng “Thêm vào màn hình chính” của trình duyệt.

## 2. Nội dung V3

- Nhập danh sách từ file **Excel `.xlsx`** theo mẫu đính kèm; từ chối `.xls` và `.csv`.
- Mẫu Excel dùng font **Times New Roman**, có hướng dẫn riêng; Số SKH, CCCD và điện thoại đặt định dạng Text để giữ số 0 đầu.
- Đọc Excel bằng `import-xlsx.js` được đóng gói cùng ứng dụng, không phụ thuộc CDN hoặc thư viện tải ngoài.
- Tự gom thành một hộ khi **Số SKH và tên Chủ hộ** giống nhau sau khi chuẩn hóa chữ hoa/thường, dấu tiếng Việt và khoảng trắng.
- Nếu cùng Số SKH nhưng tên Chủ hộ khác nhau, ứng dụng cảnh báo và tách thành các hộ riêng, không tự ý gộp.
- Có màn hình xem trước số hộ, số thành viên, dòng bỏ qua và mã hộ có chủ hộ không nhất quán trước khi xác nhận nhập.
- Có hai kiểu hiển thị: từng hộ riêng lẻ và danh sách nối tiếp; mỗi hộ vẫn có nút thu gọn/mở rộng.
- Cài đặt thông tin hiển thị cho phép đổi tên “Quản lý dân cư thôn” và “Hệ thống dữ liệu hộ gia đình”; sau khi lưu, tiêu đề ngoài ứng dụng được cập nhật.
- Mục “Đồng bộ ảnh & thông tin hệ thống” được chuyển xuống cuối Cài đặt và có công tắc ẩn/hiện kiểu iOS.
- Giữ các chức năng quản lý hộ, thành viên, tạm trú, báo cáo, ghi chú, tài khoản và phân quyền trường dữ liệu từ V2.
- Cập nhật Service Worker cache sang V3 để thiết bị tải bộ mã mới.

## 3. Cột Excel theo mẫu

Giữ nguyên thứ tự và tên 13 cột trong sheet `Danh sách hộ`:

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

Mỗi dòng là một thành viên. Cột `Chủ hộ` là tên chủ hộ lặp lại cho các thành viên cùng hộ. Nếu dòng có quan hệ `Chủ hộ` nhưng cột Chủ hộ trống, ứng dụng lấy họ tên ở dòng đó làm tên chủ hộ.

**Quan trọng:** Số SKH và CCCD phải được lưu dạng Text trong Excel. Nếu Excel đã xóa số 0 đầu khi lưu thành số, không phần mềm nào có thể khôi phục chắc chắn giá trị ban đầu. Mẫu đã định dạng các cột nhận dạng này là Text.

## 4. Cấu trúc đưa lên GitHub

Giữ nguyên cấu trúc thư mục sau tại thư mục gốc repository:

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
  /functions
    api.js
  Code_AppsScript_QuanLyDanCu.js
  README.md
```

## 5. Cập nhật Google Apps Script

1. Sao lưu Google Sheets trước khi cập nhật.
2. Mở Apps Script gắn với Google Sheets đang sử dụng.
3. Thay mã bằng `Code_AppsScript_QuanLyDanCu.js` trong gói V3.
4. Lưu dự án.
5. Chọn **Deploy → Manage deployments → Edit** (hoặc tạo deployment mới), chọn **Web app**, Execute as **Me**, Who has access **Anyone**.
6. Nếu URL Web App thay đổi, cập nhật biến môi trường `GAS_URL` trong Cloudflare Pages.

Backend V3 giữ nguyên tên các sheet dữ liệu V2 (`Ho_Gia_Dinh`, `Tam_Tru`, `Ghi_Chu`, `Cau_Hinh`, `Tai_Khoan`) và bổ sung đọc/lưu hai cấu hình tiêu đề. Không xóa sheet cũ khi chạy init. Tuy vậy, hãy sao lưu trước khi cập nhật.

## 6. Cập nhật GitHub và Cloudflare

1. Giải nén ZIP V3.
2. Đưa **toàn bộ nội dung** vào repository GitHub, bao gồm cả `import-xlsx.js`, file mẫu `.xlsx` và thư mục `functions`.
3. Commit/push lên GitHub.
4. Kiểm tra Cloudflare Pages đang kết nối đúng repository và đúng branch.
5. Trong Cloudflare Pages → Settings → Environment variables, đặt `GAS_URL` bằng URL Web App Apps Script (nếu chưa có).
6. Deploy lại Pages. Chờ deployment hoàn tất rồi mở website.
7. Nếu điện thoại vẫn hiện bản cũ, đóng PWA, mở lại website và tải lại; Service Worker V3 đã đổi cache key để yêu cầu tải bộ tài nguyên mới.

`functions/api.js` là Pages Function xử lý `/api`; giữ đúng đường dẫn và không đổi thành tệp HTML.

## 7. Tài khoản và bảo mật

- Tài khoản khởi tạo nếu sheet `Tai_Khoan` chưa có tài khoản: `admin` / `123456`.
- Đổi mật khẩu ngay sau lần đăng nhập đầu tiên.
- Tài khoản `viewer` chỉ nhận những trường đã được Trưởng khu cấp quyền; tài khoản `editor` có quyền sửa dữ liệu hộ.
- Chỉ `admin` được thay đổi tên hiển thị và quản lý tài khoản.
- Không chia sẻ tài khoản quản trị. Quyền truy cập ảnh còn phụ thuộc cài đặt chia sẻ Google Drive.

## 8. Kiểm thử đã thực hiện trong gói này

- Kiểm tra cú pháp JavaScript của mã giao diện, bộ đọc XLSX, Apps Script và Cloudflare Function.
- Tạo file XLSX thử nghiệm theo đúng 13 cột; đọc được tiếng Việt, ngày Excel và CCCD có số 0 đầu.
- Kiểm tra gom 2 thành viên cùng Số SKH + Chủ hộ vào một hộ.
- Kiểm tra cùng Số SKH nhưng khác tên Chủ hộ được cảnh báo và tách riêng.
- Kiểm tra mẫu Excel có font Times New Roman và định dạng Text cho Số SKH/CCCD/số điện thoại.

**Giới hạn kiểm thử:** môi trường tạo mã không có quyền truy cập Google Sheets/Drive và Cloudflare thật của bạn, nên không thể giả lập đăng nhập hay đồng bộ trực tiếp trên tài khoản đó. Sau khi deploy, hãy thử với bản sao Google Sheets trước khi nhập danh sách chính thức.
