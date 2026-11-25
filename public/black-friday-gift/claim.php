<?php
declare(strict_types=1);

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(array $data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_THROW_ON_ERROR);
    exit;
}

function dataDirectory(): string
{
    $root = realpath($_SERVER['DOCUMENT_ROOT']);
    $configuredPath = getenv('BF_GIFT_DATA_DIR');
    $path = $configuredPath ? realpath($configuredPath) : false;
    if (!$root || !$path || !is_dir($path) || $path === $root
        || strpos($path, $root . DIRECTORY_SEPARATOR) === 0) {
        throw new RuntimeException('Gift data directory must be outside the document root.');
    }
    return $path;
}

function claim(): void
{
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
        respond(['error' => 'Expected JSON'], 415);
    }
    $input = json_decode(file_get_contents('php://input', false, null, 0, 1024), true);
    $token = $input['token'] ?? null;
    $box = $input['box'] ?? null;
    if (!is_string($token) || !preg_match('/\A[a-f0-9]{32}\z/', $token)
        || !is_int($box) || $box < 0 || $box > 2) {
        respond(['error' => 'Invalid gift selection'], 400);
    }

    $directory = dataDirectory();
    umask(0077);
    $file = $directory . '/gift-' . hash('sha256', $token) . '.json';
    $lock = fopen($directory . '/claims.lock', 'c');
    if (!$lock || !flock($lock, LOCK_EX)) {
        throw new RuntimeException('Gift data lock unavailable.');
    }
    try {
        if (is_file($file)) {
            $prize = json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
        } else {
            $files = glob($directory . '/gift-*.json');
            if ($files === false) {
                throw new RuntimeException('Gift counter unavailable.');
            }
            $number = 101 + count($files);
            $discount = (random_int(1, 100) <= 80 ? random_int(1, 6) : random_int(7, 10)) * 5;
            $remaining = array_values(array_diff(range(5, 50, 5), [$discount]));
            $boxDiscounts = [];
            for ($index = 0; $index < 3; $index++) {
                if ($index === $box) {
                    $boxDiscounts[] = $discount;
                } else {
                    $boxDiscounts[] = array_splice($remaining, random_int(0, count($remaining) - 1), 1)[0];
                }
            }
            $prize = [
                'box' => $box,
                'discount' => $discount,
                'boxDiscounts' => $boxDiscounts,
                'number' => $number,
                'code' => 'BF-' . strtoupper(bin2hex(random_bytes(8))),
                'createdAt' => gmdate('c'),
            ];
            $json = json_encode($prize, JSON_THROW_ON_ERROR);
            $temp = tempnam($directory, 'claim-');
            try {
                if (!$temp || file_put_contents($temp, $json) !== strlen($json) || !rename($temp, $file)) {
                    throw new RuntimeException('Gift result could not be saved.');
                }
            } finally {
                if ($temp && is_file($temp)) {
                    unlink($temp);
                }
            }
        }
    } finally {
        flock($lock, LOCK_UN);
        fclose($lock);
    }
    respond($prize);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(['error' => 'Method not allowed'], 405);
}

try {
    claim();
} catch (Throwable $error) {
    error_log('Black Friday gift claim: ' . $error->getMessage());
    respond(['error' => 'Gift service unavailable'], 503);
}
