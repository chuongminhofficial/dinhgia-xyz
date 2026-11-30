<div align="center">

# Dinhgia.xyz — Nền tảng Kiểm định & Định giá Tên miền, SIM Số Đẹp & Biển Số Xe

**Một sản phẩm của Chương Minh Studio**

[![Website](https://img.shields.io/badge/Website-dinhgia.xyz-0d7480?style=flat-square&logo=googlechrome&logoColor=white)](https://dinhgia.xyz)
[![Go Gateway](https://img.shields.io/badge/API_Gateway-api.l.lc%2Fdinhgia-24b0bf?style=flat-square&logo=go&logoColor=06181c)](https://api.l.lc/dinhgia/health)
[![API Docs](https://img.shields.io/badge/Developer_API-dinhgia.xyz%2Fdevelopers-1f3038?style=flat-square&logo=openapiinitiative&logoColor=white)](https://dinhgia.xyz/developers)
[![CMSSO](https://img.shields.io/badge/Auth-CMSSO_OAuth2-0d7480?style=flat-square)](https://oauth2.chuongminh.com)
[![Payment](https://img.shields.io/badge/Payments-ApiPay.vn_(pay.chuongminh.com)-10b981?style=flat-square)](https://dinhgia.xyz/chinh-sach-thanh-toan)
[![License](https://img.shields.io/badge/SDK_Examples-MIT-blue?style=flat-square)](LICENSE)

*Nền tảng phân tích kỹ thuật thời gian thực (WHOIS/RDAP, DNS, SSL/CT Logs, Wayback Machine, ma trận 12 TLD, thế số SIM Ngũ Hành Tương Sinh & 64 Quẻ Kinh Dịch, Biển số xe đấu giá Việt Nam) vận hành trên **Unified Go API Gateway (`https://api.l.lc/dinhgia`)** kết hợp **Pooled Redis L1/L2** phản hồi dưới `1 ms`.*

</div>

---

> **Lưu ý về Kho lưu trữ Công khai:** Kho lưu trữ này cung cấp **tài liệu giới thiệu sản phẩm, bảng gói cước, đặc tả OpenAPI 3.1, hướng dẫn tích hợp REST API / SSE và bộ mã mẫu Client SDK** dành cho nhà phát triển kết nối tới `https://api.l.lc/dinhgia` & `https://dinhgia.xyz`. Toàn bộ mã nguồn lõi, trọng số định lượng và thuật toán AI độc quyền được bảo mật riêng tư bởi **Chương Minh Studio**.

---

## Điểm Nổi bật Phiên bản v9.0

### 1. Cổng API Go Hợp nhất (`https://api.l.lc/dinhgia`) & Pooled Redis L1/L2 Chịu Tải Cao
- **Hợp nhất 100% Endpoint trên Go Gateway:** Toàn bộ luồng định giá, streaming SSE, phân tích chuyên sâu Tên miền / SIM / Biển số, tỷ giá ngoại tệ, Sitemap SEO phân nhánh, xác thực CMSSO và đối soát thanh toán đều vận hành trực tiếp tại **`https://api.l.lc/dinhgia`**.
- **Độ trễ cực thấp (`< 0.2 ms` L1/Redis Hit):** Kiến trúc bộ nhớ đệm hai tầng (64-shard In-Memory L1 + Pooled Redis L2 kèm chống Cache Stampede `singleflight`) đáp ứng lưu lượng lớn ổn định và không phát sinh lỗi nghẽn kết nối.

### 2. Bàn Kiểm định Đa Tài sản & Trợ lý Chiến lược Đàm phán AI
- **Tự động nhận diện 4 nhóm tài sản trên một ô nhập duy nhất:**
  - **Tên miền & Subdomain:** Tra cứu **WHOIS / RDAP** trực tiếp, phân lớp `Liquid Domains` (`LL`, `NN`, `LLL`, `NNN`, `CVCV`, `LLLL`), từ điển thương mại song ngữ Việt–Anh, hạ tầng `MX` / `SPF` / `DMARC`, **SSL / CT Logs**, **Wayback Machine** và ma trận **12 đuôi TLD** (`.vn`, `.com.vn`, `.ai.vn`, `.com`, `.ai`, `.io`, `.net`, `.org`, `.xyz`...).
  - **SIM số đẹp 10 số:** Phân hạng đầu 4 số nhà mạng (`Viettel`, `VinaPhone`, `MobiFone`...), thế số VIP (Lục quý, Ngũ quý, Tứ quý, Tam hoa kép, Sảnh rồng, Taxi, Lộc phát, Thần tài...), chấm điểm **Ngũ Hành Tương Sinh** và trọn bộ **64 Quẻ Kinh Dịch**.
  - **Biển số xe đấu giá (Ô tô & Xe máy):** Đối chiếu mã vùng tỉnh/thành toàn quốc (`S+`, `A`, `B`, `C`), áp sàn khởi điểm đấu giá luật định, nhận diện ngũ quý / tứ quý / tam hoa kép / sảnh tiến / lộc phát, cộng hưởng mã vùng và đối chiếu các phiên trúng đấu giá tương đồng.
- **Chứng thư Thẩm định Rộng rãi & AI Broker 4 Bước:**
  - Cung cấp **03 ngưỡng giá minh bạch** (*Thu mua nhanh · Giao dịch chuẩn · Niêm yết kỳ vọng*), đối chiếu **5 mô hình định lượng độc lập**, **Bảng điểm tín nhiệm 4 trục** và **4 chiến thuật đàm phán thực chiến** kèm ước tính ROI duy trì.
  - Tích hợp sẵn **Máy tính biên lợi nhuận môi giới**, **Bàn so sánh chéo**, **Watchlist xuất CSV/JSON** và **Trình tạo tin rao / mã nhúng HTML & Markdown**.

### 3. Tự động Nhận diện Tiền tệ, Ngôn ngữ & Giao diện Zero-Flash
- Tự động chọn **đơn vị tiền tệ**, **ngôn ngữ** (`VI`, `EN`, `ZH`, `JA`, `KO`, `AR` **RTL**) và **chế độ Sáng/Tối** ngay lần đầu truy cập theo vùng địa lý & múi giờ.
- Quy đổi trực tiếp **18 đơn vị tiền tệ & tài sản**: `VND`, `USD`, `EUR`, `GBP`, `JPY`, `KRW`, `CNY`, `SGD`, `THB`, `AUD`, `CAD`, `AED`, `SAR`, `HKD`, `TWD`, `INR`, `BTC`, `XAUUSD`.

### 4. Hạn mức Tách biệt (Guest · Web CMSSO · API Key) & Gói Unlimited
- **Khách vãng lai (`guest`):** Mặc định **3 lượt kiểm định / ngày**.
- **Thành viên CMSSO (`sso_session`):** Mặc định **10 lượt Web / ngày**, tách riêng hoàn toàn khỏi bộ đếm Developer API (`mvk_live_*`).
- **Gói `unlimited` & Thanh toán tự động 24/7:** Mở khóa không giới hạn đồng thời Request API (`X-RateLimit-Limit: unlimited`), Tra cứu Web, Số lượng API Keys và Batch API; thanh toán VietQR tự động qua **`https://pay.chuongminh.com`** (ApiPay.vn).

---

## Kiến trúc Tổng quan Tích hợp (v9.0)

```mermaid
flowchart LR
    Client["Web / App / Đối tác SDK"] -->|HTTPS + X-API-Key| GoGW["Unified Go Gateway (api.l.lc/dinhgia)"]
    GoGW -->|64-Shard L1 + Pooled RESP2| Redis["Redis L1/L2 Cache & Lua Rate Limiter"]
    GoGW -->|Singleflight Fan-Out| Engine["Multi-Asset Engine (WHOIS / RDAP / DNS / SSL / SIM / Plate)"]
    GoGW -->|Broker Synthesis| AI["Multi-Provider AI Advisor"]
    GoGW -->|Live FX| FX["Exchange SaaS API (18 Currencies)"]
    Client -->|OAuth2 SSO| CMSSO["CMSSO (oauth2.chuongminh.com)"]
    Client -->|VietQR 24/7| ApiPay["ApiPay.vn (pay.chuongminh.com)"]
    ApiPay -->|HMAC-SHA256 Webhook| GoGW
```

---

## Bắt đầu Nhanh với Unified Go API Gateway

Đăng nhập tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard) để khởi tạo khóa `X-API-Key` (`mvk_live_...`), sau đó gọi trực tiếp tới `https://api.l.lc/dinhgia`:

```bash
# 1. Định giá toàn diện Tên miền, Subdomain, SIM hoặc Biển số xe
curl -sS "https://api.l.lc/dinhgia/api/v1/developer/valuate?target=taichinh.vn" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 2. Phân tích & định giá Biển số xe đấu giá Việt Nam
curl -sS "https://api.l.lc/dinhgia/api/v1/plate/analyze?plate=30K-888.88" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 3. Phân tích SIM số đẹp, Ngũ Hành Tương Sinh & 64 Quẻ Kinh Dịch
curl -sS "https://api.l.lc/dinhgia/api/v1/sim/analyze?phone=0988688888" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 4. Quét kỹ thuật WHOIS/RDAP, DNS, SSL, CT Logs, Wayback & 12 TLD
curl -sS "https://api.l.lc/dinhgia/api/v1/inspect/domain?domain=cloud.fpt.vn" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"

# 5. Kiểm tra tách biệt hạn mức Web vs API Key (hoặc Unlimited)
curl -sS "https://api.l.lc/dinhgia/api/v1/me/quota" \
  -H "X-API-Key: mvk_live_YOUR_API_KEY"
```

### Danh mục Tài liệu & Client SDK trong Repo
- [Tài liệu tích hợp REST API & SSE v9.0](docs/API_REFERENCE.md)
- [Đặc tả OpenAPI 3.1 (Swagger / Postman Import)](docs/openapi.json)
- [Luồng xác thực CMSSO, Phân tách Hạn mức & Thanh toán ApiPay.vn](docs/WEBHOOKS_AND_SSO.md)
- Ví dụ mã nguồn tích hợp: [`examples/curl.sh`](examples/curl.sh) · [`examples/example.js`](examples/example.js) · [`examples/example.php`](examples/example.php) · [`examples/example.py`](examples/example.py) · [`examples/example.go`](examples/example.go)

---

## Bảng Gói cước & Hạn mức Công khai

| Gói cước | Mã gói | Giá niêm yết | Hạn mức Web (CMSSO) | Hạn mức REST API (`X-API-Key`) | Số lượng API Keys | Định giá Hàng loạt |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Khách (Chưa đăng nhập)** | `guest` | Miễn phí | **3 lượt / ngày** | Không hỗ trợ API Key | — | — |
| **Starter Miễn phí** | `free` | **0 đ** | **10 lượt / ngày** | **100 lượt / ngày** | Tối đa 2 Keys | 3 tài sản / lần |
| **Pro Domainer** | `pro` | **199.000 đ** / tháng | **500 lượt / ngày** | **1.500 lượt / ngày** | Tối đa 5 Keys | 10 tài sản / lần |
| **Enterprise & Sàn API** | `agency` | **690.000 đ** / tháng | **∞ Không giới hạn** | **25.000 lượt / tháng** | Tối đa 20 Keys | 25 tài sản / lần |
| **Unlimited API & Enterprise** | `unlimited` | **1.490.000 đ** / tháng | **∞ Không giới hạn** | **∞ Không giới hạn** | **∞ Không giới hạn** | **∞ Không giới hạn** |

> Chi tiết bảng giá và điều khoản công khai xem tại [`https://dinhgia.xyz/developers`](https://dinhgia.xyz/developers) và [`https://dinhgia.xyz/chinh-sach-gia`](https://dinhgia.xyz/chinh-sach-gia).

---

## Liên kết Chính thức & Pháp lý

- **Trang chủ nền tảng:** https://dinhgia.xyz
- **Cổng API Go trực tiếp:** https://api.l.lc/dinhgia/health
- **Kho Định giá & Sitemap cây SEO:** https://dinhgia.xyz/dinh-gia · https://dinhgia.xyz/sitemap.xml
- **Chính sách bảo mật:** https://dinhgia.xyz/chinh-sach-bao-mat
- **Chính sách giá & Thanh toán:** https://dinhgia.xyz/chinh-sach-gia · https://dinhgia.xyz/chinh-sach-thanh-toan
- **Điều kiện cung cấp & Hoàn tiền:** https://dinhgia.xyz/dieu-kien-cung-cap · https://dinhgia.xyz/phuong-thuc-cung-cap-va-hoan-tien
- **Giải quyết khiếu nại & Hỗ trợ trực tuyến:** https://dinhgia.xyz/giai-quyet-khieu-nai · https://dinhgia.xyz/ho-tro-truc-tuyen

---

<p align="center">
  © 2026 <strong>Dinhgia.xyz</strong> — Một sản phẩm của <strong>Chương Minh Studio</strong>.
</p>
