// Example: Call Dinhgia.xyz Unified Go API Gateway from Node.js 18+ / Browser
const API_BASE = process.env.DINHGIA_API_BASE || 'https://api.l.lc/dinhgia/api/v1';
const API_KEY = process.env.DINHGIA_API_KEY || 'mvk_live_YOUR_API_KEY';

async function inspectAndValuate(target) {
  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  };

  const [valRes, tldRes, quotaRes] = await Promise.all([
    fetch(`${API_BASE}/valuate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ target, use_ai: true }),
    }),
    fetch(`${API_BASE}/domain/tlds?domain=${encodeURIComponent(target)}`, { headers }),
    fetch(`${API_BASE}/me/quota`, { headers }),
  ]);

  const val = await valRes.json();
  const tlds = await tldRes.json();
  const quota = await quotaRes.json();

  if (!valRes.ok || val.ok === false) {
    throw new Error(val.error || `HTTP ${valRes.status}`);
  }

  console.log('Asset:', val.data.normalized_asset);
  console.log('Fair Market (VND):', val.data.prices.fair_market_vnd);
  console.log('Cache Status:', val.data.cache_status, `(${val.data.compute_time_ms} ms)`);
  console.log('Taken TLDs:', `${tlds.taken_tlds}/${tlds.total_tlds}`);
  console.log('Remaining API:', quota.api_quota?.is_unlimited ? 'unlimited' : valRes.headers.get('X-RateLimit-Remaining'));
  return val.data;
}

inspectAndValuate('taichinh.vn').catch(console.error);
