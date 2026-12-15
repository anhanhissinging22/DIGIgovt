# Tự đồng bộ lên GitHub

Workspace này liên kết với `anhanhissinging22/DIGIgovt`. Khi mở thư mục trong VS Code, task **Auto sync to GitHub** sẽ theo dõi các file đã lưu. Sau khoảng 3 giây không có thay đổi, task tạo commit và đẩy lên nhánh `main`; GitHub Pages tự triển khai từ nhánh đó.

Đồng bộ cần Git được cài đặt và tài khoản `anhanhissinging22` đã đăng nhập cho Git qua Git Credential Manager. Task chỉ chạy khi remote đúng repo đã cấu hình. Có thể xem trạng thái ở **Terminal → Tasks → Auto sync to GitHub**. Nếu task chưa chạy sau khi thêm cấu hình, đóng rồi mở lại workspace trong VS Code.
