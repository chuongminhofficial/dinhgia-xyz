<?php

declare(strict_types=1);

// Example: Analyze VIP SIM, Auction License Plate & Check Quota via Unified Go Gateway (PHP 8+)
$apiBase = rtrim(getenv('DINHGIA_API_BASE') ?: 'https://api.l.lc/dinhgia/api/v1', '/');
$apiKey = getenv('DINHGIA_API_KEY') ?: 'mvk_live_YOUR_API_KEY';

function dinhgiaGet(string $url, string $apiKey): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_HTTPHEADER     => [
            'Accept: application/json',
            'X-API-Key: ' . $apiKey,
        ],
    ]);
    $raw = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return ['status' => $status, 'body' => json_decode((string) $raw, true) ?: []];
}

$sim = dinhgiaGet($apiBase . '/sim/analyze?phone=0988688888&commitment_type=prepaid', $apiKey);
$plate = dinhgiaGet($apiBase . '/plate/analyze?plate=30K-888.88', $apiKey);
$quota = dinhgiaGet($apiBase . '/me/quota', $apiKey);

echo "SIM HTTP {$sim['status']} | Plate HTTP {$plate['status']}\n";
print_r($sim['body']['data']['prices'] ?? $sim['body']);
print_r($plate['body']['data']['prices'] ?? $plate['body']);
print_r($quota['body']['api_quota'] ?? $quota['body']);
