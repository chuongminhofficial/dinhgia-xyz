#!/usr/bin/env bash
# Example: Domain, Subdomain, SIM, License Plate, Quota & FX via Unified Go Gateway (v9.0)

API_BASE="${DINHGIA_API_BASE:-https://api.l.lc/dinhgia/api/v1}"
API_KEY="${DINHGIA_API_KEY:-mvk_live_YOUR_API_KEY}"

# 1. Comprehensive Domain / Subdomain Valuation (GET)
curl -sS "${API_BASE}/developer/valuate?target=cloud.fpt.vn" \
  -H "X-API-Key: ${API_KEY}"

# 2. VIP SIM Appraisal with Five-Elements & 64 Hexagrams (GET)
curl -sS "${API_BASE}/sim/analyze?phone=0988688888&commitment_type=prepaid" \
  -H "X-API-Key: ${API_KEY}"

# 3. Vietnamese Auction License Plate Valuation (GET)
curl -sS "${API_BASE}/plate/analyze?plate=30K-888.88" \
  -H "X-API-Key: ${API_KEY}"

# 4. Technical Domain Inspection (WHOIS/RDAP, DNS, SSL/CT, Wayback)
curl -sS "${API_BASE}/inspect/domain?domain=taichinh.vn" \
  -H "X-API-Key: ${API_KEY}"

# 5. Parallel Batch Valuation (POST)
curl -sS -X POST "${API_BASE}/valuate/batch" \
  -H "Content-Type: application/json" \
  -H "X-API-Key: ${API_KEY}" \
  -d '{"targets":["taichinh.vn","0988688888","30K-888.88"]}'

# 6. Check Separated Web vs API Quota (or Unlimited status)
curl -sS "${API_BASE}/me/quota" \
  -H "X-API-Key: ${API_KEY}"

# 7. Live Multi-Currency Conversion (Public)
curl -sS "${API_BASE}/exchange/rates?amount=1490000&from=VND&to=USD"
