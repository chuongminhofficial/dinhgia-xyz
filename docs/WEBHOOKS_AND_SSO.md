# Tổng quan Luồng CMSSO, Phân Tách Hạn Mức & Thanh Toán ApiPay.vn (v9.0)

## 1. Đăng nhập Tập trung CMSSO (`oauth2.chuongminh.com`)
- **Dinhgia.xyz** và cổng **Unified Go Gateway (`https://api.l.lc/dinhgia`)** tích hợp chuẩn xác thực một chạm **CMSSO** giúp người dùng đăng nhập an toàn mà không lưu mật khẩu cục bộ.
- Hỗ trợ chuyển đổi nhiều tài khoản trong cùng phiên trình duyệt, xác minh hồ sơ trực tiếp qua `https://api.l.lc/sso/api/profile/me` và thu hồi phiên tức thì qua Webhook chữ ký số **HMAC-SHA256** (`/api/v1/webhooks/cmsso`).
- Đường dẫn truy cập trang Quản trị hệ thống hỗ trợ tùy biến linh hoạt (`admin_slug`) ngay trên giao diện Admin.

## 2. Cơ chế Tách biệt Hạn mức trên Pooled Redis (Guest · Web · API Key)
- **Khách chưa đăng nhập (`guest`):** Mặc định **3 lượt kiểm định / ngày**.
- **Tài khoản đã đăng nhập CMSSO (`sso_session`):** Mặc định **10 lượt kiểm định Web / ngày**, tách riêng hoàn toàn khỏi bộ đếm Developer API (`api_key`).
- **Gói `unlimited` (1.490.000 đ / tháng):** Mở khóa **không giới hạn** đồng thời trên cả 4 thông số: Request API (`X-RateLimit-Limit: unlimited`), Tra cứu Web, Số lượng API Keys và Batch API.

## 3. Thanh toán Nâng cấp Gói cước Tự động (`apipay.vn` · `pay.chuongminh.com`)
- Khi nâng cấp gói (`Pro Domainer`, `Enterprise & Sàn API`, `Unlimited API & Enterprise`), hệ thống tự động đối chiếu tỷ giá ngoại tệ theo thời gian thực và quy đổi chính xác sang số nguyên **VND**.
- Khởi tạo mã **VietQR Napas 247** động trên tên miền thanh toán **`https://pay.chuongminh.com`** (Thụ hưởng: **Ngân hàng Á Châu ACB** · STK `13868021` · Chủ TK `PHAM MINH CHUONG`).
- Ngay khi giao dịch hoàn tất (**3 – 15 giây**), Go Gateway xác thực chữ ký số `ApiPay-Signature` (**HMAC-SHA256**) tại `/api/v1/webhooks/apipay` và kích hoạt gói cước tức thì.

> Chi tiết chính sách thanh toán xem tại: [`https://dinhgia.xyz/chinh-sach-thanh-toan`](https://dinhgia.xyz/chinh-sach-thanh-toan).
