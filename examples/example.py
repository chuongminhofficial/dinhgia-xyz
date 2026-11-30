"""Example: Valuate assets, batch-check & query separated quotas via Unified Go Gateway (v9.0)."""

import os
import requests

API_BASE = os.getenv("DINHGIA_API_BASE", "https://api.l.lc/dinhgia/api/v1").rstrip("/")
API_KEY = os.getenv("DINHGIA_API_KEY", "mvk_live_YOUR_API_KEY")
HEADERS = {"X-API-Key": API_KEY}

# 1. Full Valuation + AI Broker Strategy
val_resp = requests.post(
    f"{API_BASE}/valuate",
    headers=HEADERS,
    json={"target": "cloud.fpt.vn", "use_ai": True},
    timeout=15,
)
val_resp.raise_for_status()
data = val_resp.json()["data"]

# 2. Check Quota Status (Web vs API vs Unlimited)
quota_resp = requests.get(f"{API_BASE}/me/quota", headers=HEADERS, timeout=10)
quota_resp.raise_for_status()
api_quota = quota_resp.json().get("api_quota", {})

print("Asset:", data["normalized_asset"])
print("Fair Market (VND):", data["prices"]["fair_market_vnd"])
print("Negotiation Tips:", len(data.get("ai_insight", {}).get("negotiation_tips", [])))
print("Limit Header:", val_resp.headers.get("X-RateLimit-Limit"))
print("API Unlimited:", api_quota.get("is_unlimited"))
