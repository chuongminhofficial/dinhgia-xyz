<?php

declare(strict_types=1);

// Example: Call Dinhgia.xyz REST API using PHP 8+ cURL
$apiKey = getenv('DINHGIA_API_KEY') ?: 'mvk_live_YOUR_API_KEY';

$ch = curl_init('https://dinhgia.xyz/api/valuate');
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_TIMEOUT        => 15,
    CURLOPT_HTTPHEADER     => [
        'Content-Type: application/json',
        'X-API-Key: ' . $apiKey,
    ],
    CURLOPT_POSTFIELDS     => json_encode([
        'target' => '0988688888',
        'use_ai' => true,
    ], JSON_UNESCAPED_UNICODE),
]);

$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$data = json_decode((string) $response, true);
echo "HTTP {$status}\n";
print_r($data['data']['prices'] ?? $data);
