<?php
// Server-side proxy for the test-drive form (replaces app/api/test-drive/route.ts).
// Keeps the API key out of the browser.
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Method not allowed']);
    exit;
}

$endpoint = 'https://api.ayatiworks.com/api/v1/public/skoda-slavia/skoda_slavia_-_book_a_test_drive/records';
$apiKey = 'cdf76e34f15e682a275ff49b5b4313fc209a3df302d2308b62547d381d8b4a3d';

$form = json_decode(file_get_contents('php://input'), true);
if (!is_array($form)) {
    http_response_code(400);
    echo json_encode(['message' => 'Invalid request body.']);
    exit;
}

$payload = [
    'full_name' => $form['name'] ?? null,
    'city' => $form['city'] ?? null,
    'dealer' => $form['dealer'] ?? null,
    'email_address' => $form['email'] ?? null,
    'mobile_number' => $form['phone'] ?? null,
    'preferred_date' => $form['date'] ?? null,
    'preferred_time_slot' => $form['timeSlot'] ?? null,
    'marketing_consent' => !empty($form['offers']),
];

$ch = curl_init($endpoint);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'X-API-Key: ' . $apiKey],
    CURLOPT_POSTFIELDS => json_encode($payload),
    CURLOPT_TIMEOUT => 20,
]);
$body = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$err = curl_error($ch);
curl_close($ch);

if ($body === false) {
    error_log('Test-drive API request failed: ' . $err);
    http_response_code(500);
    echo json_encode(['message' => 'Unable to submit your request. Please try again.']);
    exit;
}

$result = json_decode($body, true);
if (!is_array($result)) {
    $result = ['message' => 'The test-drive service returned an invalid response.'];
}
if ($status >= 400 && isset($result['details']['fields'][0])) {
    $f = $result['details']['fields'][0];
    $result['message'] = ($f['field'] ?? 'Request') . ': ' . ($f['message'] ?? 'Validation failed');
}

http_response_code($status ?: 500);
echo json_encode($result);
