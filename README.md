<div align="center">

# Dinhgia.xyz (Mavalu) — Nền tảng Kiểm định & Định giá Tên miền, SIM Số Đẹp

**Một sản phẩm của Chương Minh Studio**

[![Website](https://img.shields.io/badge/Website-dinhgia.xyz-0d7480?style=flat-square&logo=googlechrome&logoColor=white)](https://dinhgia.xyz)
[![API Docs](https://img.shields.io/badge/Developer_API-dinhgia.xyz%2Fdevelopers-1f3038?style=flat-square&logo=openapiinitiative&logoColor=white)](https://dinhgia.xyz/developers)
[![CMSSO](https://img.shields.io/badge/Auth-CMSSO_OAuth2-0d7480?style=flat-square)](https://oauth2.chuongminh.com)
[![Payment](https://img.shields.io/badge/Payments-ApiPay.vn_(pay.chuongminh.com)-10b981?style=flat-square)](https://dinhgia.xyz/chinh-sach-thanh-toan)
[![License](https://img.shields.io/badge/Examples-MIT-blue?style=flat-square)](LICENSE)

*Nền tảng phân tích kỹ thuật thời gian thực (WHOIS/RDAP, DNS, SSL/CT Logs, Wayback Machine, ma trận 12 TLD & cấu trúc thế số SIM) kết hợp quy đổi đa tiền tệ 18 quốc gia, phân tích chuyên sâu bằng AI trên chứng cứ thực và hệ thống REST API mở rộng.*

</div>

---

> **Lưu ý về Kho lưu trữ Công khai:** Đây là kho lưu trữ công khai chứa **tài liệu giới thiệu sản phẩm, bảng gói cước, đặc tả tích hợp REST API và mã mẫu Client SDK** cho nhà phát triển kết nối với `https://dinhgia.xyz`. Toàn bộ mã nguồn lõi, thuật toán định giá độc quyền và hạ tầng vận hành được bảo mật riêng tư bởi **Chương Minh Studio**.

---

## Tính năng Nổi bật

### 1. Bàn Kiểm định Hợp nhất (Tên miền, Subdomain & SIM Số Đẹp)
- **Tự động nhận diện thông minh & Gợi ý đa dạng:** Một ô nhập duy nhất tự động phân loại tên miền gốc (`.vn`, `.com`, `.ai`, `.io`, `.net`...), tên miền phụ (`subdomain`) và thuê bao SIM 10 số Việt Nam (`Viettel`, `VinaPhone`, `MobiFone`, `Vietnamobile`...).
- **Quét dữ liệu kỹ thuật đa nguồn theo thời gian thực:**
  - Tra cứu **WHOIS / RDAP** trực tiếp (VNNIC, Verisign, IANA RDAP) để đọc tuổi đời tên miền, ngày cấp/hết hạn, nhà đăng ký (`Registrar`) và trạng thái khóa chuyển nhượng.
  - Phân tích **DNS (A/NS/MX)**, chứng chỉ **SSL / Certificate Transparency (CT Logs)**, lịch sử lưu trữ **Wayback Machine** và độ phủ trên **12 đuôi TLD** phổ biến.
  - Chấm điểm thế số **SIM VIP** (Lục quý, Ngũ quý, Tứ quý, Tam hoa kép, Sảnh tiến, Taxi, Lộc phát, Thần tài, Năm sinh...) kèm phong thủy Ngũ Hành, Tổng nút và Quẻ Kinh Dịch.
- **Nhận định AI dựa trên hồ sơ chứng cứ thực:** Mô hình AI nhận toàn bộ hồ sơ kiểm định thực tế và rổ giao dịch tương đồng (k-NN) để viết nhận xét chiến lược giá, kịch bản đàm phán và chân dung người mua thay cho văn mẫu chung chung.
- **Dải giá tham khảo 03 mức minh bạch:** **Thu mua nhanh (Xả thợ)** · **Giao dịch chuẩn thị trường** · **Niêm yết kỳ vọng** kèm bảng bóc tách trọng số định lượng.

### 2. Giao diện Chuẩn Apple HIG, Đa Ngôn Ngữ (6 Ngôn Ngữ + RTL) & Quy đổi 18 Tiền Tệ
- **Thiết kế đáp ứng cao cấp:** Cụm chuyển đổi ngôn ngữ & sáng/tối (`.mv-prefs-capsule`) đồng bộ chiều cao với menu tài khoản trên Desktop; bố cục hamburger tối ưu trên Tablet/Mobile, biểu đồ phân tích lưu lượng trực quan và thanh cuộn tối giản cho cả chế độ Sáng/Tối.
- **Tự động nhận diện vùng truy cập:** Hỗ trợ `VI`, `EN`, `ZH`, `JA`, `KO`, `AR` (**RTL**) và quy đổi tức thì sang **18 đơn vị tiền tệ & tài sản** (`VND`, `USD`, `EUR`, `GBP`, `JPY`, `KRW`, `CNY`, `SGD`, `THB`, `AUD`, `CAD`, `AED`, `SAR`, `HKD`, `TWD`, `INR`, `BTC`, `XAUUSD`).

### 3. Cơ chế Hạn mức Tách biệt (Khách · Web CMSSO · API Key) & Gói Unlimited
- **Khách vãng lai (Guest):** Mặc định **3 lượt kiểm định / ngày** theo thiết bị và IP.
- **Thành viên đăng nhập CMSSO (Web):** Mặc định **10 lượt kiểm định Web / ngày** tách biệt hoàn toàn với bộ đếm Developer API (dùng trên web không làm tiêu hao hạn mức API Key và ngược lại).
- **Developer API Keys (`mvk_live_*`):** Tự khởi tạo, xoay khóa (Rotate), thu hồi (Revoke), lọc **Allowed Origins / IP** và theo dõi biểu đồ chi tiết theo chu kỳ ngày/tuần/tháng.
- **Gói Unlimited toàn diện & Khả năng tuỳ biến từ Admin:** Hỗ trợ chế độ không giới hạn (`-1` / `X-RateLimit-Limit: unlimited`) cho API request, tra cứu Web, số lượng API Key và Batch API; đồng thời quản trị viên có thể cấu hình toàn bộ hạn mức, Favicon và tuỳ biến đường dẫn trang quản trị (`admin_slug`) ngay trên giao diện Admin.

### 4. Hệ sinh thái REST API Mở rộng & Thanh toán ApiPay.vn (`pay.chuongminh.com`)
- **8 nhóm Endpoint công khai & xác thực:** Định giá đầy đủ, định giá hàng loạt (Batch), quét kỹ thuật Domain (WHOIS/DNS/CT/Wayback), kiểm tra nhanh độ phủ 12 TLD, phân tích chuyên sâu SIM phong thủy, truy vấn giao dịch tham chiếu, kiểm tra trạng thái hạn mức Web/API và quy đổi tỷ giá ngoại tệ trực tiếp.
- **Thanh toán tự động 24/7:** Tự động quy đổi ngoại tệ sang **VND**, tạo mã **VietQR Napas 247** qua **`https://pay.chuongminh.com`** và xác nhận tức thì bằng Webhook **HMAC-SHA256 (`ApiPay-Signature`)**.

---

## Kiến trúc Tổng quan Tích hợp (High-Level)

```mermaid
flowchart LR
    Client["Web / App / Đối tác API"] -->|HTTPS + X-API-Key| Gateway["Dinhgia.xyz API Gateway"]
    Gateway -->|Quota Split| Quotas["Web Bucket (10/day) vs API Bucket / Unlimited"]
    Gateway -->|Cache < 2ms| Cache["Redis Cache Layer"]
    Gateway -->|Live Inspection| Engine["Valuation Engine (WHOIS / RDAP / DNS / SSL / SIM / AI)"]
    Gateway -->|FX Matrix| FX["Exchange SaaS API (18 Currencies)"]
    Client -->|OAuth2 SSO| CMSSO["CMSSO (oauth2.chuongminh.com)"]
    Client -->|VietQR 24/7| ApiPay["ApiPay.vn (pay.chuongminh.com)"]
    ApiPay -->|HMAC-SHA256 Webhook| Gateway
```

---

## Bắt đầu Nhanh với REST API

Đăng nhập tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard) để tạo khóa `X-API-Key` (`mvk_live_...`), sau đó gọi trực tiếp các endpoint:

```bash
# 1. Định giá toàn diện tên miền hoặc SIM
curl -sS "https://dinhgia.xyz/api/valuate?target=taichinh.vn" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 2. Quét thông số kỹ thuật WHOIS, DNS, SSL, CT Logs & 12 TLD
curl -sS "https://dinhgia.xyz/api/inspect-domain?domain=taichinh.vn" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 3. Kiểm tra hạn mức Web vs API Key (hoặc trạng thái Unlimited)
curl -sS "https://dinhgia.xyz/api/quota" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"
```

Xem đầy đủ tài liệu và ví dụ mã nguồn tại:
- [Tài liệu REST API chi tiết](docs/API_REFERENCE.md)
- [Tổng quan luồng CMSSO, Hạn mức Tách biệt & ApiPay.vn](docs/WEBHOOKS_AND_SSO.md)
- Thư mục ví dụ Client SDK: [`examples/curl.sh`](examples/curl.sh), [`examples/example.js`](examples/example.js), [`examples/example.php`](examples/example.php), [`examples/example.py`](examples/example.py), [`examples/example.go`](examples/example.go)

---

## Bảng Gói cước & Hạn mức Công khai

| Gói cước | Mã gói | Giá niêm yết | Hạn mức Web (CMSSO) | Hạn mức REST API (`X-API-Key`) | Developer API Keys | Batch Limit |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Khách (Không đăng nhập)** | `guest` | Miễn phí | **3 lượt / ngày** | Không hỗ trợ API Key | — | — |
| **Starter Miễn phí** | `free` | **0 đ** / tháng | **10 lượt / ngày** | **100 lượt / ngày** | Tối đa 2 Keys | 3 tài sản / lần |
| **Pro Domainer** | `pro` | **199.000 đ** / tháng | **500 lượt / ngày** | **1.500 lượt / ngày** | Tối đa 5 Keys | 10 tài sản / lần |
| **Enterprise & Sàn API** | `agency` | **690.000 đ** / tháng | **∞ Unlimited** | **25.000 lượt / tháng** | Tối đa 20 Keys | 25 tài sản / lần |
| **Unlimited API & Enterprise** | `unlimited` | **1.490.000 đ** / tháng | **∞ Unlimited** | **∞ Unlimited** | **∞ Unlimited Keys** | **∞ Unlimited Batch** |

> Tất cả thông số hạn mức, chu kỳ làm mới (`day` / `week` / `month`), trạng thái Unlimited và bảng giá đều được đồng bộ động từ Admin Dashboard. Chi tiết xem tại [`https://dinhgia.xyz/developers`](https://dinhgia.xyz/developers) và [`https://dinhgia.xyz/chinh-sach-gia`](https://dinhgia.xyz/chinh-sach-gia).

---

## Hồ sơ Pháp lý, Sitemap SEO & Hỗ trợ Trực tuyến

- **Trang chủ nền tảng:** https://dinhgia.xyz
- **Kho dữ liệu & Sitemap cây:** https://dinhgia.xyz/dinh-gia · https://dinhgia.xyz/so-do-trang · https://dinhgia.xyz/sitemap.xml
- **Chính sách bảo mật:** https://dinhgia.xyz/chinh-sach-bao-mat
- **Chính sách giá:** https://dinhgia.xyz/chinh-sach-gia
- **Chính sách về thanh toán:** https://dinhgia.xyz/chinh-sach-thanh-toan
- **Điều kiện & hạn chế cung cấp dịch vụ:** https://dinhgia.xyz/dieu-kien-cung-cap
- **Phương thức cung cấp dịch vụ & hoàn tiền:** https://dinhgia.xyz/phuong-thuc-cung-cap-va-hoan-tien
- **Giải quyết phản ánh, khiếu nại:** https://dinhgia.xyz/giai-quyet-khieu-nai
- **Hỗ trợ trực tuyến:** https://dinhgia.xyz/ho-tro-truc-tuyen · Email: `support@dinhgia.xyz`

---

<p align="center">
  © 2026 <strong>Dinhgia.xyz (Mavalu)</strong> — Một sản phẩm của <strong>Chương Minh Studio</strong>.
</p>
