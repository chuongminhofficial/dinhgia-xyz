# Tổng quan Luồng CMSSO, Phân Tách Hạn Mức & Thanh Toán ApiPay.vn

## 1. Đăng nhập Tập trung CMSSO (`oauth2.chuongminh.com`)
- **Dinhgia.xyz** tích hợp hệ thống xác thực một chạm **CMSSO** giúp người dùng đăng nhập an toàn mà không cần tạo hay lưu mật khẩu cục bộ.
- Hỗ trợ chuyển đổi nhiều tài khoản trong cùng phiên trình duyệt và tự động đồng bộ thu hồi phiên thời gian thực qua Webhook chữ ký số **HMAC-SHA256**.
- Đường dẫn truy cập trang Quản trị hệ thống hỗ trợ **tuỳ biến linh hoạt** (`admin_slug` và tùy chọn đóng đường dẫn mặc định) từ Admin Dashboard.

## 2. Cơ chế Tách biệt Hạn mức (Guest · Web · API Key) & Gói Unlimited
- **Khách chưa đăng nhập:** Mặc định được cấp **3 lượt kiểm định / ngày**.
- **Tài khoản đã đăng nhập CMSSO:** Mặc định được cấp **10 lượt kiểm định Web / ngày** (`sso_session`), tách riêng hoàn toàn khỏi bộ đếm Developer API (`api_key`).
- **Tài khoản nâng cấp gói `unlimited` (1.490.000 đ / tháng):** Mở khóa **không giới hạn** đồng thời trên cả 4 thông số: Request API (`X-RateLimit-Limit: unlimited`), Tra cứu Web, Số lượng API Keys và Batch API. Mọi giới hạn đều có thể tùy chỉnh linh hoạt từ Admin Dashboard.

## 3. Thanh toán Nâng cấp Gói cước Tự động (`apipay.vn` · `pay.chuongminh.com`)
- Khi mua gói (`Pro Domainer`, `Enterprise & Sàn API`, `Unlimited API & Enterprise`), hệ thống tự động quy đổi tỷ giá ngoại tệ (nếu người dùng đang xem bằng `USD`, `EUR`, `JPY`...) sang số nguyên **VND** theo thời gian thực.
- Khởi tạo mã **VietQR Napas 247** động trên tên miền thanh toán chính thức **`https://pay.chuongminh.com`** (Tài khoản thụ hưởng chính thức: **Ngân hàng Á Châu ACB** · STK `13868021` · Chủ TK `PHAM MINH CHUONG`).
- Ngay khi giao dịch ghi có thành công (**3 – 15 giây**), cổng đối soát tự động xác thực chữ ký số `ApiPay-Signature` (HMAC-SHA256) và kích hoạt gói cước + hạn mức mới ngay lập tức.

> Chi tiết chính sách thanh toán và hỗ trợ đối soát xem tại: [`https://dinhgia.xyz/chinh-sach-thanh-toan`](https://dinhgia.xyz/chinh-sach-thanh-toan).
