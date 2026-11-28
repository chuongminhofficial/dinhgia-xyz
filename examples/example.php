<?php

declare(strict_types=1);

// Example: Analyze VIP SIM, Check Quota Bucket & Query Exchange Rate via PHP 8+ cURL
$apiKey = getenv('DINHGIA_API_KEY') ?: 'mvk_live_YOUR_API_KEY';

function apiGet(string $url, string $apiKey): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
        CURLOPT_HTTPHEADER     => ['X-API-Key: ' . $apiKey],
    ]);
    $raw = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return ['status' => $status, 'body' => json_decode((string) $raw, true) ?: []];
}

$sim = apiGet('https://dinhgia.xyz/api/sim-analyze?phone=0988688888&commitment_type=prepaid', $apiKey);
$quota = apiGet('https://dinhgia.xyz/api/quota', $apiKey);

echo "SIM HTTP {$sim['status']}\n";
print_r($sim['body']['data']['prices'] ?? $sim['body']);
print_r($quota['body']['api_quota'] ?? $quota['body']);
