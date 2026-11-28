"""Example: Inspect domains, check separated quotas & convert VND/USD via Dinhgia.xyz REST API."""

import os
import requests

API_KEY = os.getenv("DINHGIA_API_KEY", "mvk_live_YOUR_API_KEY")
HEADERS = {"X-API-Key": API_KEY}

# 1. Full Valuation + AI Insight
val_resp = requests.post(
    "https://dinhgia.xyz/api/valuate",
    headers=HEADERS,
    json={"target": "taichinh.vn", "use_ai": True},
    timeout=15,
)
val_resp.raise_for_status()
data = val_resp.json()["data"]

# 2. Check Quota Status (Web vs API vs Unlimited)
quota_resp = requests.get("https://dinhgia.xyz/api/quota", headers=HEADERS, timeout=10)
quota_resp.raise_for_status()
api_quota = quota_resp.json().get("api_quota", {})

print("Asset:", data["normalized_asset"])
print("Fair Market (VND):", data["prices"]["fair_market_vnd"])
print("Limit Header:", val_resp.headers.get("X-RateLimit-Limit"))
print("API Unlimited:", api_quota.get("is_unlimited"))
