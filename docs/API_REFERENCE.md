# Tài liệu Tích hợp REST API — Dinhgia.xyz (Mavalu)

Tài liệu hướng dẫn nhà phát triển, sàn giao dịch tên miền và đại lý SIM số đẹp tích hợp trực tiếp dịch vụ kiểm định & định giá của **Dinhgia.xyz** (`https://dinhgia.xyz`) vào hệ thống của mình.

## 1. Xác thực (`Authentication`)

Mọi yêu cầu API trả phí hoặc theo hạn mức tài khoản đều xác thực bằng khóa API cá nhân tạo tại [`https://dinhgia.xyz/dashboard`](https://dinhgia.xyz/dashboard):

```http
X-API-Key: mvk_live_YOUR_SECRET_KEY
```

Hoặc sử dụng chuẩn Bearer header:

```http
Authorization: Bearer mvk_live_YOUR_SECRET_KEY
```

> Khuyến nghị cấu hình **Allowed Origins / IP** cho từng khóa API và bật tính năng xoay khóa định kỳ trên Dashboard.

---

## 2. Danh sách Endpoint Công khai

| Method | Endpoint | Mô tả | Xác thực |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/valuate?target=<asset>` | Kiểm định & định giá nhanh 1 tên miền, subdomain hoặc số SIM | `X-API-Key` |
| `POST` | `/api/valuate` | Kiểm định chi tiết với tùy chọn `use_ai`, `specs` | `X-API-Key` |
| `GET` | `/api/exchange` | Bảng tỷ giá quy đổi thời gian thực 18 đơn vị tiền tệ (`base=VND`) | Public |

---

## 3. Ví dụ Yêu cầu & Phản hồi (`POST /api/valuate`)

### Request

```http
POST https://dinhgia.xyz/api/valuate
Content-Type: application/json
X-API-Key: mvk_live_YOUR_SECRET_KEY

{
  "target": "taichinh.vn",
  "use_ai": true
}
```

### Response (`200 OK`)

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

---

## 4. Header Theo dõi Hạn mức (`Rate Limiting`)

Mọi phản hồi API đều trả về bộ header tiêu chuẩn giúp hệ thống của bạn chủ động điều tiết lưu lượng:

| Header | Ý nghĩa |
| :--- | :--- |
| `X-RateLimit-Limit` | Tổng hạn mức request trong chu kỳ hiện tại |
| `X-RateLimit-Remaining` | Số lượt request còn lại |
| `X-Quota-Period` | Chu kỳ làm mới (`day`, `week` hoặc `month`) |

---

## 5. Mã lỗi Phổ biến

| HTTP Status | Nguyên nhân | Hướng xử lý |
| :--- | :--- | :--- |
| `400` / `422` | Chuỗi tên miền hoặc số SIM không đúng định dạng | Kiểm tra lại tham số `target` |
| `401` / `403` | API Key sai, đã bị thu hồi hoặc sai `Allowed Origins` | Tạo/kiểm tra lại khóa tại Dashboard |
| `429` | Vượt quá hạn mức request trong chu kỳ | Chờ chu kỳ kế tiếp hoặc nâng cấp gói tại `/developers` |
| `5xx` | Lỗi tạm thời khi truy vấn sổ đăng ký gốc | Tự động thử lại theo cơ chế exponential backoff |
