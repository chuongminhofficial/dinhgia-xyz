#!/usr/bin/env bash
# Example: Domain & SIM Valuation via Dinhgia.xyz REST API

API_KEY="${DINHGIA_API_KEY:-mvk_live_YOUR_API_KEY}"

# 1. Domain appraisal (GET)
curl -sS "https://dinhgia.xyz/api/valuate?target=taichinh.vn" \
  -H "X-API-Key: ${API_KEY}"

# 2. VIP SIM appraisal with AI insight (POST)
curl -sS -X POST "https://dinhgia.xyz/api/valuate" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${API_KEY}" \
  -d '{"target":"0988688888","use_ai":true}'
