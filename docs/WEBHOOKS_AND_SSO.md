# Tổng quan Luồng Đăng nhập CMSSO & Thanh toán ApiPay.vn

## 1. Đăng nhập Tập trung CMSSO (`oauth2.chuongminh.com`)
- **Dinhgia.xyz** tích hợp hệ thống xác thực một chạm **CMSSO** giúp người dùng đăng nhập nhanh mà không cần tạo hay lưu mật khẩu cục bộ.
- Hỗ trợ chuyển đổi nhiều tài khoản trong cùng phiên trình duyệt và tự động đồng bộ thu hồi phiên an toàn qua Webhook chữ ký số **HMAC-SHA256**.

## 2. Thanh toán Nâng cấp Gói cước Tự động (`apipay.vn` · `pay.chuongminh.com`)
- Khi nâng cấp gói cước (`Pro Domainer`, `Enterprise & Sàn API`), hệ thống tự động quy đổi tỷ giá ngoại tệ (nếu người dùng đang xem bằng `USD`, `EUR`, `JPY`...) sang số nguyên **VND** theo thời gian thực.
- Khởi tạo mã **VietQR Napas 247** động trên tên miền thanh toán chính thức **`https://pay.chuongminh.com`**.
- Ngay khi giao dịch chuyển khoản ghi có thành công (3 – 15 giây), cổng đối soát tự động xác thực chữ ký số `ApiPay-Signature` và mở khóa hạn mức mới tức thì cho tài khoản.

> Chi tiết chính sách thanh toán và hỗ trợ đối soát xem tại: [`https://dinhgia.xyz/chinh-sach-thanh-toan`](https://dinhgia.xyz/chinh-sach-thanh-toan).
