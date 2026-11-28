"""Example: Call Dinhgia.xyz REST API from Python 3."""

import os
import requests

API_KEY = os.getenv("DINHGIA_API_KEY", "mvk_live_YOUR_API_KEY")

resp = requests.post(
    "https://dinhgia.xyz/api/valuate",
    headers={"X-API-Key": API_KEY},
    json={"target": "taichinh.vn", "use_ai": True},
    timeout=15,
)
resp.raise_for_status()
data = resp.json()["data"]
print("Asset:", data["normalized_asset"])
print("Fair Market (VND):", data["prices"]["fair_market_vnd"])
print("Remaining:", resp.headers.get("X-RateLimit-Remaining"))
