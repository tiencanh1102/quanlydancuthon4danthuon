# Web App Quản lý dân cư — bản khởi đầu

Ứng dụng gồm giao diện web, Cloudflare Worker làm API trung gian và Google Apps Script ghi/đọc Google Sheets.

## Tính năng trong bản này
- Đăng nhập Admin / thành viên.
- Gom nhân khẩu theo mã hộ khẩu.
- Thêm, sửa, xóa nhân khẩu (xóa chỉ Admin).
- Import Excel theo mẫu; tải mẫu Excel.
- Thêm cột tùy chỉnh.
- Thêm hàng bằng thao tác thêm nhân khẩu.
- Lọc giới tính, tuổi, tình trạng hộ, mã hộ và địa chỉ.
- Báo cáo, xuất CSV, in / lưu PDF từ trình duyệt.
- Tạo tài khoản thành viên và phân quyền xem theo trường.
- Cloudflare Worker kiểm tra quyền trước khi trả dữ liệu.
- Mật khẩu băm PBKDF2-HMAC-SHA256 với salt riêng; phiên đăng nhập ký HMAC, thời hạn 8 giờ.

> Đây là bản MVP để triển khai và kiểm thử. Trước khi đưa dữ liệu dân cư thật vào sử dụng, cần kiểm thử bảo mật, bổ sung quy trình đổi mật khẩu, khóa tài khoản, chống dò mật khẩu, giới hạn tốc độ, sao lưu/khôi phục, và rà soát pháp lý về dữ liệu cá nhân. Google Sheets không nên được coi là kho lưu trữ mã hóa đầu-cuối. Dữ liệu CCCD cần được hạn chế tối đa, bảo vệ phù hợp và chỉ xử lý khi có căn cứ, thẩm quyền.

## 1. Tạo Google Sheet
1. Tạo một Google Spreadsheet mới.
2. Mở Extensions → Apps Script.
3. Thay nội dung `Code.gs` bằng file `google-apps-script/Code.gs` trong gói này.
4. Trong Apps Script, mở Project Settings → Script Properties và thêm:
   - `SPREADSHEET_ID`: phần ID trong URL Google Sheets.
   - `SHARED_SECRET`: chuỗi bí mật dài, ngẫu nhiên tối thiểu 32 bytes.
5. Chạy hàm `doPost` không trực tiếp; triển khai Deploy → New deployment → Web app.
6. Execute as: Me. Who has access: Anyone. Lưu URL Web App lại để cấu hình Worker.
   - Endpoint công khai về mặt mạng nhưng yêu cầu secret; secret chỉ được đặt trong Worker và Script Properties, không đưa vào frontend.
   - Không chia sẻ Google Sheet cho thành viên dân cư; chỉ tài khoản quản trị dữ liệu có quyền truy cập.

## 2. Cấu hình Cloudflare
Cài Node.js và Wrangler, sau đó tại thư mục dự án:

```bash
npm install -g wrangler
wrangler login
```

Thiết lập secrets (không commit các giá trị này lên GitHub):

```bash
wrangler secret put APPS_SCRIPT_URL
wrangler secret put APPS_SCRIPT_SECRET
wrangler secret put SESSION_SECRET
wrangler secret put BOOTSTRAP_ADMIN_PASSWORD
```

- `APPS_SCRIPT_URL`: URL triển khai Apps Script.
- `APPS_SCRIPT_SECRET`: phải giống `SHARED_SECRET` trong Script Properties.
- `SESSION_SECRET`: chuỗi ngẫu nhiên dài tối thiểu 32 bytes, khác `APPS_SCRIPT_SECRET`.
- `BOOTSTRAP_ADMIN_PASSWORD`: mật khẩu Admin khởi tạo mạnh. Chỉ dùng cho lần đăng nhập đầu tiên của `admin`; sau khi tài khoản admin đã được tạo trong sheet, thay hoặc xóa secret này.

Chạy thử:

```bash
wrangler dev
```

Triển khai:

```bash
wrangler deploy
```

## 3. Đưa mã nguồn lên GitHub
1. Tạo repository mới, ví dụ `quan-ly-dan-cu`.
2. Giải nén gói này và tải toàn bộ thư mục lên repository.
3. Không tải lên các file `.env`, khóa, mật khẩu, URL bí mật có kèm token hoặc bản sao dữ liệu dân cư.
4. Trong Cloudflare, vào Workers & Pages → Create → Pages / Connect to Git.
5. Với cấu trúc này, có thể triển khai bằng Wrangler từ máy tính; hoặc cấu hình pipeline GitHub Actions để chạy `wrangler deploy`.
6. Nếu dùng Pages build từ Git, cấu hình build command phù hợp với Wrangler và thư mục gốc của repo; secrets đặt trong Worker Settings → Variables and Secrets.

## 4. Đăng nhập lần đầu
- Tên đăng nhập: `admin`
- Mật khẩu: giá trị bạn đã đặt cho `BOOTSTRAP_ADMIN_PASSWORD`.
- Worker chỉ tạo tài khoản admin khi chưa có tài khoản `admin` và mật khẩu khớp bootstrap secret.
- Sau lần đăng nhập đầu, xóa `BOOTSTRAP_ADMIN_PASSWORD` khỏi Worker secrets nếu nền tảng cho phép; giữ lại thông tin khôi phục an toàn.

## 5. Mẫu Excel
Trong tab Dữ liệu, chọn **Mẫu Excel**. Các cột mẫu:
- Mã hộ khẩu
- Họ và tên
- Quan hệ với chủ hộ
- Ngày sinh (YYYY-MM-DD)
- Giới tính
- Số CCCD
- Ngày cấp CCCD
- Nơi cấp CCCD
- Điện thoại
- Địa chỉ cư trú
- Tình trạng hộ

Mỗi dòng là một nhân khẩu. Những dòng cùng Mã hộ khẩu sẽ được gom thành một hộ. Có thể thêm cột tùy chỉnh trong ứng dụng; mẫu tải về sẽ có thêm các cột tùy chỉnh hiện tại.

## 6. Ghi chú quan trọng / giới hạn bản MVP
- Trình duyệt cần kết nối CDN SheetJS để đọc/ghi `.xlsx`; nếu môi trường không cho dùng CDN, tải SheetJS về và tự host trong `public`.
- Bản đầu hỗ trợ phân quyền xem trường; quyền sửa hiện ở mức cơ bản (`edit`) và xóa / import / quản lý thành viên chỉ Admin.
- Các trường chuẩn nhạy cảm như số CCCD chỉ nên cấp quyền khi thực sự cần thiết. Thành viên không có quyền sẽ không nhận được trường đó từ API.
- Cần thêm kiểm soát truy cập theo tổ/khu vực nếu mở rộng phạm vi.
- Nên bật 2FA ở tài khoản Google/Cloudflare, giới hạn người có quyền chỉnh sửa Apps Script và Google Sheet.
- Không nhập dữ liệu thật cho đến khi đã kiểm thử trên dữ liệu giả, kiểm tra phân quyền, backup, khôi phục và phê duyệt quy trình xử lý dữ liệu của đơn vị.

## 7. Khắc phục lỗi thường gặp
- `Không kết nối được Google Sheets`: kiểm tra URL Apps Script, quyền deploy, `SPREADSHEET_ID`.
- `Unauthorized`: kiểm tra `APPS_SCRIPT_SECRET` và `SHARED_SECRET` giống nhau.
- Không đăng nhập được Admin: kiểm tra `BOOTSTRAP_ADMIN_PASSWORD`, tên đăng nhập phải là `admin`.
- Import lỗi: tải lại mẫu Excel mới nhất; cột bắt buộc là `Mã hộ khẩu` và `Họ và tên`.
