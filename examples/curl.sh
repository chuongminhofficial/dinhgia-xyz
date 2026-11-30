#!/usr/bin/env bash
# Example: Domain, Subdomain, SIM, TLD Matrix, Quota & FX via Dinhgia.xyz REST API

API_KEY="${DINHGIA_API_KEY:-mvk_live_YOUR_API_KEY}"

# 1. Comprehensive Domain / Subdomain Valuation (GET)
curl -sS "https://dinhgia.xyz/api/valuate?target=taichinh.vn" \
  -H "X-API-Key: ${API_KEY}"

# 2. VIP SIM Appraisal with Feng Shui & AI Insight (GET)
curl -sS "https://dinhgia.xyz/api/sim-analyze?phone=0988688888&commitment_type=prepaid" \
  -H "X-API-Key: ${API_KEY}"

# 3. Vietnamese Auction License Plate Valuation (GET)
curl -sS "https://dinhgia.xyz/api/plate-analyze?plate=30K-888.88" \
  -H "X-API-Key: ${API_KEY}"

# 4. Technical Domain Inspection (WHOIS/RDAP, DNS, SSL/CT, Wayback, TLD Matrix)
curl -sS "https://dinhgia.xyz/api/inspect-domain?domain=taichinh.vn" \
  -H "X-API-Key: ${API_KEY}"

# 5. Check Separated Web vs API Quota (or Unlimited status)
curl -sS "https://dinhgia.xyz/api/quota" \
  -H "X-API-Key: ${API_KEY}"

# 6. Live Multi-Currency Conversion (Public)
curl -sS "https://dinhgia.xyz/api/exchange?amount=1490000&from=VND&to=USD"
