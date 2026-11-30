# Tài liệu Tích hợp REST API — Dinhgia.xyz (Mavalu)

Tài liệu hướng dẫn nhà phát triển, sàn giao dịch tên miền và đại lý SIM số đẹp tích hợp trực tiếp hệ sinh thái kiểm định & định giá của **Dinhgia.xyz** (`https://dinhgia.xyz`) vào hệ thống của mình.

## 1. Xác thực (`Authentication`)

Mọi yêu cầu API theo hạn mức gói cước đều xác thực bằng khóa API cá nhân tạo tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard):

```http
X-API-Key: mvk_live_YOUR_SECRET_KEY
```

Hoặc sử dụng chuẩn Bearer header:

```http
Authorization: Bearer mvk_live_YOUR_SECRET_KEY
```

> Khuyến nghị cấu hình **Allowed Origins / IP** cho từng khóa API và bật tính năng xoay khóa định kỳ trên Dashboard. Hạn mức gọi qua `X-API-Key` được tính **tách biệt hoàn toàn** với hạn mức kiểm định trực tiếp trên Web (`CMSSO session`).

---

## 2. Danh sách Endpoint Công khai & Developer API

| Method | Endpoint | Mô tả | Xác thực |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/valuate?target=<asset>` | Kiểm định & định giá nhanh 1 tên miền, subdomain, số SIM hoặc biển số xe | `X-API-Key` |
| `POST` | `/api/valuate` | Kiểm định chi tiết kèm AI insight (`use_ai`) và thông số (`specs`) | `X-API-Key` |
| `POST` | `/api/portal?route=valuate/batch` | Định giá đồng thời nhiều tài sản trong 1 request (hỗ trợ gói **Unlimited Batch**) | `X-API-Key` / Session |
| `GET` | `/api/inspect-domain?domain=<host>` | Quét kỹ thuật WHOIS/RDAP, DNS (`A`/`NS`/`MX`), SSL/CT Logs, Wayback & ma trận TLD | `X-API-Key` |
| `GET` | `/api/domain-tlds?domain=<keyword>` | Kiểm tra nhanh độ phủ đăng ký trên các đuôi TLD phổ biến | `X-API-Key` |
| `GET` | `/api/sim-analyze?phone=<digits>` | Phân tích nhà mạng, đầu 4 số, thế số VIP, Ngũ Hành, 64 Quẻ Kinh Dịch & 3 mức giá SIM | `X-API-Key` |
| `GET` | `/api/plate-analyze?plate=<code>` | Phân tích mã tỉnh, loại xe (`car`/`motorbike`), thế biển số, 64 Quẻ Kinh Dịch & 3 mức giá đấu giá | `X-API-Key` |
| `GET` | `/api/comparables?category=domain\|sim\|plate` | Truy vấn danh sách giao dịch tham chiếu thực tế tương đồng | Public |
| `GET` | `/api/quota` | Kiểm tra tách biệt hạn mức Web Session, API Key và trạng thái `is_unlimited` | `X-API-Key` / Session |
| `GET` | `/api/exchange` | Bảng tỷ giá 18 tiền tệ (`?amount=&from=VND&to=USD` để quy đổi trực tiếp) | Public |

---

## 3. Ví dụ Yêu cầu & Phản hồi

### A. Định giá Toàn diện (`POST /api/valuate`)

```http
POST https://dinhgia.xyz/api/valuate
Content-Type: application/json
X-API-Key: mvk_live_YOUR_SECRET_KEY

{
  "target": "taichinh.vn",
  "use_ai": true
}
```

```json
{
  "ok": true,
  "data": {
    "request_id": "MV-261129-0001",
    "category": "domain",
    "normalized_asset": "taichinh.vn",
    "classification": "Tên miền Thương hiệu Ngành Tài chính",
    "prices": {
      "quick_sale_vnd": 18500000,
      "fair_market_vnd": 28500000,
      "expected_ask_vnd": 39000000
    },
    "confidence_score": 91,
    "cache_status": "live",
    "compute_time_ms": 1420.5
  }
}
```

### B. Quét Kỹ thuật Tên miền (`GET /api/inspect-domain?domain=taichinh.vn`)

Trả về hồ sơ `dossier` (ngày tạo, ngày hết hạn, nhà đăng ký, DNS `A`/`NS`/`MX`, lịch sử lưu trữ, độ phủ TLD) kèm object `quota` hiện tại.

### C. Phân tích & Định giá SIM Chuyên sâu (`GET /api/sim-analyze?phone=0988688888&commitment_type=prepaid`)

Tham số `commitment_type` nhận: `prepaid` (trả trước chính chủ), `postpaid_clean` (trả sau sạch) hoặc `postpaid_locked` (vướng cam kết). Trả về chi tiết đầu 4 số, thế số VIP, Ngũ Hành, Tổng nút, 64 Quẻ Kinh Dịch, giao dịch tương đồng và nhận định AI.

### C2. Phân tích & Định giá Biển số Xe Đấu giá (`GET /api/plate-analyze?plate=30K-888.88`)

Tham số tùy chọn `vehicle_type` nhận `auto` (mặc định tự nhận diện theo seri chữ cái), `car` (ô tô) hoặc `motorbike` (xe máy). Trả về mã vùng cấp biển, phân hạng kinh tế vùng (`S+`, `A`, `B`, `C`), sàn khởi điểm luật định, thế số 5 chữ số cuối, 64 Quẻ Kinh Dịch, 3 ngưỡng giá tham khảo và các phiên trúng đấu giá tương đồng.

### D. Định giá Hàng loạt (`POST /api/portal/valuate/batch`)

```http
POST https://dinhgia.xyz/api/portal/valuate/batch
Content-Type: application/json
X-API-Key: mvk_live_YOUR_SECRET_KEY

{
  "targets": ["taichinh.vn", "oauth2.chuongminh.com", "0988688888"]
}
```

- Giới hạn số phần tử mỗi request phụ thuộc gói cước (`3`, `10`, `25` hoặc **Unlimited Batch** ở gói `unlimited` với biên an toàn tối đa mỗi batch HTTP).

### E. Kiểm tra Trạng thái Hạn mức (`GET /api/quota`)

```json
{
  "ok": true,
  "auth_type": "api_key",
  "quota": {
    "used": 14,
    "limit": -1,
    "remaining": -1,
    "is_unlimited": true,
    "period": "month",
    "auth_mode": "api_key"
  },
  "web_quota": {
    "used": 2,
    "limit": -1,
    "remaining": -1,
    "is_unlimited": true,
    "period": "month",
    "auth_mode": "sso_session"
  }
}
```

### F. Quy đổi Ngoại tệ Thời gian thực (`GET /api/exchange?amount=2540000&from=VND&to=USD`)

Trả về ma trận tỷ giá 18 tiền tệ (`rates`) kèm object `conversion` chứa `amount_vnd` và `converted` nếu có tham số `amount`.

---

## 4. Header Theo dõi Hạn mức (`Rate Limiting`)

Mọi phản hồi từ API đều đi kèm bộ HTTP headers chuẩn giúp client tự điều tiết tốc độ hoặc nhận biết gói Unlimited:

| Header | Giá trị / Ý nghĩa |
| :--- | :--- |
| `X-RateLimit-Limit` | Tổng hạn mức request trong chu kỳ, hoặc **`unlimited`** đối với gói Không giới hạn |
| `X-RateLimit-Remaining` | Số lượt request còn lại, hoặc **`unlimited`** đối với gói Không giới hạn |
| `X-RateLimit-Reset` | Số giây còn lại trước khi chu kỳ hạn mức tự động làm mới |
| `X-Quota-Period` | Chu kỳ làm mới hiện tại (`day`, `week` hoặc `month`) |
| `X-Quota-Bucket` | Tên bộ đếm đang áp dụng (`guest`, `sso_session`, `api_key`, hoặc `admin`) |

---

## 5. Mã lỗi Phổ biến

| HTTP Status | Nguyên nhân | Hướng xử lý |
| :--- | :--- | :--- |
| `400` / `422` | Tên miền, subdomain hoặc số SIM không hợp lệ | Kiểm tra lại tham số `target` / `domain` / `phone` |
| `401` / `403` | API Key không hợp lệ, bị thu hồi hoặc sai `Allowed Origins / IP` | Kiểm tra hoặc tạo khóa mới tại `/dashboard` |
| `429` | Vượt quá hạn mức cho phép (`guest`, `web` hoặc `api_key`) | Chờ `X-RateLimit-Reset` giây hoặc nâng cấp gói (lên tới `unlimited`) tại `/developers` |
| `5xx` | Lỗi tạm thời khi truy vấn sổ đăng ký WHOIS/RDAP gốc | Thử lại theo cơ chế exponential backoff |
