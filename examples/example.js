// Example: Call Dinhgia.xyz REST APIs from Node.js 18+
const API_KEY = process.env.DINHGIA_API_KEY || 'mvk_live_YOUR_API_KEY';

async function inspectAndValuate(target) {
  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  };

  const [valRes, tldRes, quotaRes] = await Promise.all([
    fetch('https://dinhgia.xyz/api/valuate', {
      method: 'POST',
      headers,
      body: JSON.stringify({ target, use_ai: true }),
    }),
    fetch(`https://dinhgia.xyz/api/domain-tlds?domain=${encodeURIComponent(target)}`, { headers }),
    fetch('https://dinhgia.xyz/api/quota', { headers }),
  ]);

  const val = await valRes.json();
  const tlds = await tldRes.json();
  const quota = await quotaRes.json();

  if (!valRes.ok || val.ok === false) {
    throw new Error(val.error || `HTTP ${valRes.status}`);
  }

  console.log('Asset:', val.data.normalized_asset);
  console.log('Fair Market (VND):', val.data.prices.fair_market_vnd);
  console.log('Taken TLDs:', `${tlds.taken_tlds}/${tlds.total_tlds}`);
  console.log('Quota Bucket:', valRes.headers.get('X-Quota-Bucket'));
  console.log('Remaining API:', quota.api_quota?.is_unlimited ? 'unlimited' : valRes.headers.get('X-RateLimit-Remaining'));
  return val.data;
}

inspectAndValuate('taichinh.vn').catch(console.error);
