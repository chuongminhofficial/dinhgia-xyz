// Example: Call Dinhgia.xyz REST API from Node.js 18+ or Browser (server-side recommended)
const API_KEY = process.env.DINHGIA_API_KEY || 'mvk_live_YOUR_API_KEY';

async function valuateAsset(target) {
  const res = await fetch('https://dinhgia.xyz/api/valuate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': API_KEY,
    },
    body: JSON.stringify({ target, use_ai: true }),
  });

  const payload = await res.json();
  if (!res.ok || payload.ok === false) {
    throw new Error(payload.error || `HTTP ${res.status}`);
  }

  console.log('Asset:', payload.data.normalized_asset);
  console.log('Fair Market (VND):', payload.data.prices.fair_market_vnd);
  console.log('RateLimit Remaining:', res.headers.get('X-RateLimit-Remaining'));
  return payload.data;
}

valuateAsset('taichinh.vn').catch(console.error);
