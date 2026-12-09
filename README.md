# Hệ Thống Quản Lý Dân Cư (QLDC)

Ứng dụng web quản lý hộ khẩu, nhân khẩu, trạng thái thường trú/tạm trú/tạm vắng, hỗ trợ tìm kiếm nhanh, lọc theo khu vực/trạng thái, nhập/xuất CSV, phân quyền thao tác và đồng bộ qua Google Apps Script + Google Sheets.

## Cấu trúc thư mục
- `index.html`: Giao diện chính của ứng dụng.
- `style.css`: Style giao diện kính mờ (Glass/Liquid Glass) tương thích máy tính và điện thoại.
- `app.js`: Logic quản lý danh sách nhân khẩu, bộ lọc, nhập/xuất CSV, phân quyền và đồng bộ.
- `apps-script/Code.gs`: Mã Google Apps Script mẫu để lưu dữ liệu vào Google Sheets.

## Hướng dẫn tải lên GitHub và chạy
1. Tạo một repository mới trên GitHub (ví dụ: `quan-ly-dan-cu`).
2. Giải nén file `.zip` và tải toàn bộ file lên repository (hoặc dùng `git add . && git commit && git push`).
3. Để chạy trực tiếp trên web miễn phí, bật **GitHub Pages** trong `Settings -> Pages` (chọn branch `main`, thư mục `/ (root)`) hoặc kết nối repository với **Cloudflare Pages**.
4. Nếu muốn lưu tập trung lên Google Sheets, mở `apps-script/Code.gs`, triển khai Web App trên Google Apps Script và dán URL vào nút **Cấu hình Sync** trên giao diện.
