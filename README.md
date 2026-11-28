<div align="center">

# Dinhgia.xyz (Mavalu) — Nền tảng Kiểm định & Định giá Tên miền, SIM Số Đẹp

**Một sản phẩm của Chương Minh Studio**

[![Website](https://img.shields.io/badge/Website-dinhgia.xyz-0d7480?style=flat-square&logo=googlechrome&logoColor=white)](https://dinhgia.xyz)
[![API Docs](https://img.shields.io/badge/Developer_API-dinhgia.xyz%2Fdevelopers-1f3038?style=flat-square&logo=openapiinitiative&logoColor=white)](https://dinhgia.xyz/developers)
[![CMSSO](https://img.shields.io/badge/Auth-CMSSO_OAuth2-0d7480?style=flat-square)](https://oauth2.chuongminh.com)
[![Payment](https://img.shields.io/badge/Payments-ApiPay.vn_(pay.chuongminh.com)-10b981?style=flat-square)](https://dinhgia.xyz/chinh-sach-thanh-toan)
[![License](https://img.shields.io/badge/Examples-MIT-blue?style=flat-square)](LICENSE)

*Nền tảng phân tích kỹ thuật thời gian thực (WHOIS/RDAP, DNS, SSL/CT Logs, Wayback Machine, ma trận 12 TLD & cấu trúc thế số SIM) kết hợp quy đổi đa tiền tệ 18 quốc gia và REST API hiệu năng cao.*

</div>

---

> **Lưu ý về Kho lưu trữ Công khai:** Đây là kho lưu trữ công khai chứa **tài liệu giới thiệu sản phẩm, đặc tả tích hợp REST API và mã mẫu Client SDK** cho nhà phát triển kết nối với `https://dinhgia.xyz`. Toàn bộ mã nguồn lõi, thuật toán định giá độc quyền và hạ tầng vận hành được bảo mật riêng tư bởi **Chương Minh Studio**.

---

## Tính năng Nổi bật

### 1. Bàn Kiểm định Hợp nhất (Tên miền, Subdomain & SIM Số Đẹp)
- **Tự động nhận diện thông minh:** Một ô nhập duy nhất tự động phân loại tên miền gốc (`.vn`, `.com`, `.ai`, `.io`, `.net`...), tên miền phụ (`subdomain`) và thuê bao SIM 10 số Việt Nam (`Viettel`, `VinaPhone`, `MobiFone`, `Vietnamobile`...).
- **Quét dữ liệu kỹ thuật đa nguồn theo thời gian thực:**
  - Tra cứu **WHOIS / RDAP** trực tiếp (VNNIC, Verisign, IANA RDAP) để đọc tuổi đời tên miền, ngày cấp/hết hạn, nhà đăng ký (`Registrar`) và trạng thái khóa chuyển nhượng.
  - Phân tích **DNS**, chứng chỉ **SSL / Certificate Transparency (CT Logs)**, lịch sử lưu trữ **Wayback Machine** và độ phủ trên **12 đuôi TLD** phổ biến.
  - Chấm điểm thế số **SIM VIP** (Lục quý, Ngũ quý, Tứ quý, Tam hoa kép, Sảnh tiến, Taxi, Lộc phát, Thần tài, Năm sinh...) kèm phân tích đầu số cổ và độ thanh khoản.
- **Dải giá tham khảo 03 mức minh bạch:**
  - **Thu mua nhanh (Xả thợ)** · **Giao dịch chuẩn thị trường** · **Niêm yết kỳ vọng** kèm bảng giải trình bóc tách 100% trọng số định lượng và giao dịch tham chiếu thực tế.

### 2. Đa ngôn ngữ (6 ngôn ngữ + RTL), Chế độ Sáng/Tối & Quy đổi 18 Tiền tệ
- Tự động nhận diện quốc gia truy cập lần đầu để gợi ý ngôn ngữ (`VI`, `EN`, `ZH`, `JA`, `KO`, `AR` hỗ trợ đầy đủ **RTL**), chế độ Sáng/Tối và đơn vị tiền tệ.
- Tích hợp **Exchange Rate SaaS API** quy đổi thời gian thực sang **18 đơn vị tiền tệ & tài sản** (`VND`, `USD`, `EUR`, `GBP`, `JPY`, `KRW`, `CNY`, `SGD`, `THB`, `AUD`, `CAD`, `AED`, `SAR`, `HKD`, `TWD`, `INR`, `BTC`, `XAUUSD`).

### 3. Hệ sinh thái Developer API & Quản lý Hạn mức Linh hoạt
- **Đăng nhập một chạm CMSSO (`oauth2.chuongminh.com`):** Xác thực tập trung OAuth2 an toàn, không lưu mật khẩu cục bộ, hỗ trợ chuyển nhanh nhiều tài khoản và đồng bộ thu hồi phiên thời gian thực qua Webhook.
- **Developer API Keys (`mvk_live_*`):** Tự khởi tạo, xoay khóa (Rotate), thu hồi (Revoke), giới hạn nguồn gọi theo **Domain / IP (`Allowed Origins`)** và theo dõi biểu đồ thống kê lưu lượng theo ngày.
- **Định giá đơn lẻ & Hàng loạt (Batch Valuation):** Hỗ trợ truy vấn đơn lẻ (`GET/POST /api/valuate`) và kiểm định đồng thời nhiều tài sản trong một yêu cầu.

### 4. Thanh toán Gói cước Tự động 24/7 qua ApiPay.vn (`pay.chuongminh.com`)
- Tự động quy đổi tỷ giá ngoại tệ sang số nguyên **VND** trước khi khởi tạo mã **VietQR Napas 247**.
- Đối soát tự động qua Webhook chữ ký số **HMAC-SHA256 (`ApiPay-Signature`)**, nâng cấp gói cước và làm mới hạn mức ngay trong **3 – 15 giây**.

---

## Kiến trúc Tổng quan Tích hợp (High-Level)

```mermaid
flowchart LR
    Client["Web / App / Đối tác API"] -->|HTTPS + X-API-Key| Gateway["Dinhgia.xyz API Gateway"]
    Gateway -->|Cache < 2ms| Cache["Redis Cache Layer"]
    Gateway -->|Live Inspection| Engine["Valuation Engine (WHOIS / RDAP / DNS / SSL / SIM)"]
    Gateway -->|FX Matrix| FX["Exchange SaaS API (18 Currencies)"]
    Client -->|OAuth2 SSO| CMSSO["CMSSO (oauth2.chuongminh.com)"]
    Client -->|VietQR 24/7| ApiPay["ApiPay.vn (pay.chuongminh.com)"]
    ApiPay -->|HMAC-SHA256 Webhook| Gateway
```

---

## Bắt đầu Nhanh với REST API

Đăng nhập tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard) để tạo khóa `X-API-Key` (`mvk_live_...`), sau đó gọi trực tiếp endpoint:

```bash
curl -sS "https://dinhgia.xyz/api/valuate?target=taichinh.vn" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"
```

Xem đầy đủ tài liệu và ví dụ mã nguồn tại:
- [Tài liệu REST API chi tiết](docs/API_REFERENCE.md)
- [Tổng quan luồng CMSSO & ApiPay.vn](docs/WEBHOOKS_AND_SSO.md)
- Thư mục ví dụ Client SDK: [`examples/curl.sh`](examples/curl.sh), [`examples/example.js`](examples/example.js), [`examples/example.php`](examples/example.php), [`examples/example.py`](examples/example.py), [`examples/example.go`](examples/example.go)

---

## Bảng Gói cước Công khai

| Gói cước | Mã gói | Hạn mức kiểm định | Developer API Keys | Batch Limit |
| :--- | :--- | :--- | :--- | :--- |
| **Starter Miễn phí** | `free` | 10 lượt / ngày | Tối đa 2 Keys | 3 tài sản / lần |
| **Pro Domainer** | `pro` | 500 lượt / ngày | Tối đa 5 Keys | 10 tài sản / lần |
| **Enterprise & Sàn API** | `agency` | 25.000 lượt / tháng | Tối đa 20 Keys | 25 tài sản / lần |

> Chi tiết bảng giá và ưu đãi mới nhất luôn được cập nhật công khai tại [`https://dinhgia.xyz/developers`](https://dinhgia.xyz/developers) và [`https://dinhgia.xyz/chinh-sach-gia`](https://dinhgia.xyz/chinh-sach-gia).

---

## Hồ sơ Pháp lý & Hỗ trợ Trực tuyến

- **Trang chủ nền tảng:** https://dinhgia.xyz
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
