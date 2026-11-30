# Tài liệu Tích hợp REST API & SSE (v9.0) — Dinhgia.xyz

Tài liệu hướng dẫn nhà phát triển, sàn giao dịch tên miền, đại lý SIM số đẹp và đơn vị đấu giá biển số tích hợp trực tiếp vào **Unified Go API Gateway** của **Dinhgia.xyz**.

## 1. Base URL & Xác thực (`Authentication`)

- **Primary Go API Gateway (Khuyến nghị độ trễ thấp nhất):**
  ```text
  https://api.l.lc/dinhgia
  ```
- **Web Proxy Tương thích ngược:** `https://dinhgia.xyz` (tự động định tuyến về Go Gateway).

Mọi yêu cầu Developer API xác thực qua khóa `mvk_live_*` khởi tạo tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard):

```http
X-API-Key: mvk_live_YOUR_SECRET_KEY
```

Hoặc chuẩn `Bearer`:

```http
Authorization: Bearer mvk_live_YOUR_SECRET_KEY
```

> Hạn mức gọi qua `X-API-Key` được quản lý bằng bộ đếm nguyên tử trên Redis và **tách biệt hoàn toàn** với hạn mức kiểm định trực tiếp trên trình duyệt (`CMSSO Web Session`).

---

## 2. Danh mục Endpoint trên `https://api.l.lc/dinhgia`

| Method | Endpoint | Chức năng | Xác thực |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/developer/valuate?target=<asset>` | Định giá toàn diện 1 tên miền, subdomain, số SIM hoặc biển số xe | `X-API-Key` |
| `POST` | `/api/v1/valuate` | Định giá chi tiết kèm nhận định AI Broker (`use_ai`) và `specs` tùy chọn | `X-API-Key` / Guest |
| `POST` / `GET` | `/api/v1/valuate/stream` | Streaming tiến trình kiểm định đa nguồn thời gian thực qua **SSE (`text/event-stream`)** | `X-API-Key` / Guest |
| `POST` | `/api/v1/valuate/batch` | Định giá song song nhiều tài sản trong 1 request (hỗ trợ **Unlimited Batch**) | `X-API-Key` / CMSSO |
| `GET` | `/api/v1/inspect/domain?domain=<host>` | Quét kỹ thuật WHOIS/RDAP, DNS (`A`/`AAAA`/`NS`/`MX`/`TXT`), SSL/CT Logs & Wayback | `X-API-Key` |
| `GET` | `/api/v1/domain/tlds?domain=<sld>` | Kiểm tra đồng thời tình trạng đăng ký trên **12 đuôi TLD** thương mại | `X-API-Key` |
| `GET` | `/api/v1/sim/analyze?phone=<digits>` | Phân tích nhà mạng, đầu 4 số, thế số VIP, Ngũ Hành Tương Sinh & 64 Quẻ Kinh Dịch | `X-API-Key` |
| `GET` | `/api/v1/plate/analyze?plate=<code>` | Định giá biển số ô tô / xe máy đấu giá: mã vùng, sàn luật định, thế số & 64 Quẻ Dịch | `X-API-Key` |
| `GET` | `/api/v1/comparables?category=domain\|sim\|plate` | Truy xuất danh sách thương vụ giao dịch tham chiếu thực tế tương đồng | Public |
| `GET` | `/api/v1/me/quota` | Kiểm tra tách biệt hạn mức API Key, Web Session và cờ `is_unlimited` | `X-API-Key` / CMSSO |
| `GET` | `/api/v1/exchange/rates` | Ma trận tỷ giá 18 đơn vị tiền tệ & tài sản (`?amount=&from=VND&to=USD`) | Public |
| `GET` | `/health` | Kiểm tra trạng thái hoạt động của Go Gateway, PostgreSQL Pool & Redis Pool | Public |

---

## 3. Ví dụ Yêu cầu & Phản hồi Chuẩn

### A. Định giá Toàn diện & Kịch bản Đàm phán AI (`POST /api/v1/valuate`)

```http
POST https://api.l.lc/dinhgia/api/v1/valuate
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
    "request_id": "MV-261201-0001",
    "category": "domain",
    "normalized_asset": "taichinh.vn",
    "classification": "Tên miền Thương hiệu Ngành Tài chính — Hạng S",
    "prices": {
      "quick_sale_vnd": 42000000,
      "fair_market_vnd": 66500000,
      "expected_ask_vnd": 89000000
    },
    "confidence_score": 93,
    "cache_status": "memory-hit",
    "compute_time_ms": 0.18,
    "ai_insight": {
      "liquidity_rating": "Cao",
      "estimated_time_to_sell": "2 – 6 tuần",
      "target_buyer_persona": "Định chế Fintech, Cổng thanh toán, Chứng khoán & Bảo hiểm số",
      "summary": "Nhận định chuyên sâu dựa trên độ phủ TLD, thâm niên WHOIS và độ hội tụ của 5 mô hình...",
      "negotiation_tips": [
        "Neo giá niêm yết công khai ở vùng 89 triệu ₫ để tạo biên thương lượng 15–22%...",
        "Nhấn mạnh độ phủ các đuôi mở rộng đã được đăng ký nhằm chứng minh cầu thương hiệu...",
        "So sánh chi phí sở hữu một lần với CPC quảng cáo từ khóa ngành tài chính...",
        "Thực hiện giao dịch qua hợp đồng chuyển nhượng VNNIC hoặc trung gian ký quỹ uy tín..."
      ]
    }
  }
}
```

### B. Định giá Hàng loạt (`POST /api/v1/valuate/batch`)

```http
POST https://api.l.lc/dinhgia/api/v1/valuate/batch
Content-Type: application/json
X-API-Key: mvk_live_YOUR_SECRET_KEY

{
  "targets": ["taichinh.vn", "cloud.fpt.vn", "0988688888", "30K-888.88"]
}
```

### C. Phân tích SIM Phong Thủy (`GET /api/v1/sim/analyze?phone=0988688888&commitment_type=prepaid`)

Tham số `commitment_type` hỗ trợ: `prepaid` (trả trước), `postpaid_clean` (trả sau sạch), `postpaid_locked` (cam kết cước). Phản hồi trả về đầy đủ nhà mạng, thế số VIP, Ngũ Hành bản mệnh & mệnh tương sinh, Tổng nút, Quẻ Kinh Dịch và 3 ngưỡng giá.

### D. Phân tích Biển Số Xe Đấu Giá (`GET /api/v1/plate/analyze?plate=30K-888.88&vehicle_type=auto`)

Tham số `vehicle_type` hỗ trợ: `auto`, `car`, `motorbike`. Phản hồi bao gồm tỉnh/thành cấp biển, phân hạng kinh tế vùng (`S+`, `A`, `B`, `C`), mức giá sàn đấu giá luật định, bội số định giá và các thương vụ trúng đấu giá tương đồng.

### E. Kiểm tra Hạn mức Tách biệt (`GET /api/v1/me/quota`)

```json
{
  "ok": true,
  "auth_type": "api_key",
  "api_quota": {
    "used": 18,
    "limit": -1,
    "remaining": -1,
    "is_unlimited": true,
    "period": "month"
  },
  "web_quota": {
    "used": 3,
    "limit": -1,
    "remaining": -1,
    "is_unlimited": true,
    "period": "day"
  }
}
```

---

## 4. HTTP Headers Theo dõi Hạn mức (`Rate Limiting`)

| Header | Ý nghĩa |
| :--- | :--- |
| `X-RateLimit-Limit` | Tổng hạn mức trong chu kỳ hiện tại, hoặc **`unlimited`** với gói Không giới hạn |
| `X-RateLimit-Remaining` | Số lượt còn lại trong chu kỳ, hoặc **`unlimited`** |
| `X-RateLimit-Reset` | Số giây còn lại cho tới thời điểm tự động làm mới bộ đếm |
| `X-Quota-Period` | Chu kỳ tính hạn mức (`day`, `week`, `month`) |
| `X-Quota-Bucket` | Kênh hạn mức áp dụng (`guest`, `sso_session`, `api_key`, `admin`) |

---

## 5. Mã trạng thái HTTP

| HTTP Code | Nguyên nhân | Khuyến nghị xử lý |
| :--- | :--- | :--- |
| `200` | Thành công | Đọc kết quả trong trường `data` |
| `400` / `422` | Đầu vào không đúng định dạng tên miền / SIM / biển số | Kiểm tra lại tham số truyền lên |
| `401` / `403` | Thiếu khóa `X-API-Key`, khóa đã thu hồi hoặc khác Origin/IP cho phép | Kiểm tra cấu hình khóa tại `/dashboard` |
| `429` | Đạt ngưỡng giới hạn request trong chu kỳ | Đợi `X-RateLimit-Reset` giây hoặc nâng cấp gói tại `/developers` |
| `5xx` | Sổ đăng ký WHOIS/RDAP gốc phản hồi chậm tạm thời | Thử lại với cơ chế exponential backoff |
