# Quản Lý Dân Cư (Chuyển đổi từ kiến trúc V32)

## Cấu trúc gói tệp
- `index.html`: Giao diện 5 tab chức năng, thanh điều hướng Dock, hỗ trợ vuốt chuyển tab và Lightbox phóng to ảnh.
- `style.css`: Giao diện kính mờ (Liquid Glass) hỗ trợ chế độ Sáng / Tối và responsive trên điện thoại / máy tính.
- `app.js`: Logic quản lý Hộ gia đình & Nhân khẩu, Bảng tổng hợp & Cột tùy chỉnh (+), Biến động & Đóng góp quỹ (VietQR), Hương ước & Thông báo, Cấu hình địa bàn/tài khoản/JSON.
- `functions/api.js`: Cloudflare Pages Function ẩn `GAS_URL` qua biến môi trường và proxy ảnh Google Drive (`?action=driveImg`) cùng VietQR (`?action=qrProxy`).
- `apps-script/Code_DanCu_AppsScript.js`: Mã Google Apps Script khởi tạo và đồng bộ các sheet `Ho_Gia_Dinh`, `Nhan_Khau`, `Bien_Dong_Dan_Cu`, `Dong_Gop_Quy`, `Bang_Tong_Hop`, `Tai_Khoan` và `_System_Meta`.

## Hướng dẫn đưa lên GitHub & Cloudflare Pages
1. Giải nén file ZIP và đẩy toàn bộ thư mục lên repository GitHub.
2. Kết nối repository với **Cloudflare Pages** và thiết lập biến môi trường `GAS_URL` trỏ tới Web App của Google Apps Script.
