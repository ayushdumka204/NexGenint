<?php
declare(strict_types=1);

// Email settings for PHP mail(). No SMTP username/password is required.
define('SITE_NAME', getenv('SITE_NAME') ?: 'NexGen Market Research Services Pvt. Ltd.');
define('FROM_EMAIL', getenv('MAIL_FROM') ?: 'mail@nexgenint.com');
define('ADMIN_EMAIL', getenv('MAIL_TO') ?: 'mail@nexgenint.com');

function nexgen_json(int $status, array $payload): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: no-store');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function nexgen_post_only(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        nexgen_json(200, ['success' => true]);
        exit;
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST, OPTIONS');
        nexgen_json(405, ['success' => false, 'message' => 'Method not allowed.']);
    }
}

function nexgen_field(string $key, int $max = 500, bool $required = false): ?string
{
    $value = trim((string) ($_POST[$key] ?? ''));
    if ($required && $value === '') {
        nexgen_json(422, ['success' => false, 'message' => "Please provide {$key}."]);
    }
    if (function_exists('mb_strlen') ? mb_strlen($value) > $max : strlen($value) > $max) {
        nexgen_json(422, ['success' => false, 'message' => "{$key} is too long."]);
    }
    return $value === '' ? null : $value;
}

function nexgen_email_ok(string $email): void
{
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        nexgen_json(422, ['success' => false, 'message' => 'Enter a valid email address.']);
    }
}

function nexgen_ref(string $prefix): string
{
    return $prefix . '-' . strtoupper(bin2hex(random_bytes(4)));
}

function nexgen_upload(string $key, string $folder, array $extensions, int $maxBytes): ?array
{
    if (!isset($_FILES[$key]) || $_FILES[$key]['error'] === UPLOAD_ERR_NO_FILE) return null;
    $file = $_FILES[$key];
    if ($file['error'] !== UPLOAD_ERR_OK || $file['size'] < 1 || $file['size'] > $maxBytes) {
        nexgen_json(422, ['success' => false, 'message' => 'Upload failed or file is too large.']);
    }
    $original = basename((string) $file['name']);
    $ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
    if (!in_array($ext, $extensions, true)) {
        nexgen_json(422, ['success' => false, 'message' => 'This file type is not allowed.']);
    }
    if (!is_uploaded_file($file['tmp_name'])) {
        nexgen_json(422, ['success' => false, 'message' => 'Invalid uploaded file.']);
    }
    $dir = dirname(__DIR__) . '/uploads/' . $folder;
    if (!is_dir($dir) && !mkdir($dir, 0750, true) && !is_dir($dir)) {
        throw new RuntimeException('Cannot create upload directory.');
    }
    $stored = bin2hex(random_bytes(16)) . '.' . $ext;
    if (!move_uploaded_file($file['tmp_name'], $dir . '/' . $stored)) {
        throw new RuntimeException('Cannot store uploaded file.');
    }
    return ['path' => 'uploads/' . $folder . '/' . $stored, 'original' => $original];
}

/**
 * Send notification using PHP's built-in mail() function.
 * This does not require SMTP credentials. Delivery depends on the hosting provider's mail setup.
 */
function nexgen_send_email(string $subject, array $rows, string $replyEmail = '', string $replyName = ''): bool
{
    if (!function_exists('mail')) {
        error_log('[nexgen mail] PHP mail() is unavailable on this hosting account.');
        return false;
    }
    if (!filter_var(ADMIN_EMAIL, FILTER_VALIDATE_EMAIL) || !filter_var(FROM_EMAIL, FILTER_VALIDATE_EMAIL)) {
        error_log('[nexgen mail] MAIL_TO or MAIL_FROM is not a valid email address.');
        return false;
    }

    $body = SITE_NAME . "\n\n";
    foreach ($rows as $label => $value) {
        $body .= $label . ': ' . (string) ($value ?? '—') . "\n";
    }
    $body .= "\nSent on: " . date('Y-m-d H:i:s');

    // Prevent header injection from user-controlled values.
    $safeSubject = str_replace(["\r", "\n"], '', $subject);
    $headers = [];
    $headers[] = 'From: ' . SITE_NAME . ' <' . FROM_EMAIL . '>';
    if (filter_var($replyEmail, FILTER_VALIDATE_EMAIL)) {
        $safeReplyName = trim(str_replace(["\r", "\n"], '', $replyName));
        $headers[] = 'Reply-To: ' . ($safeReplyName !== '' ? $safeReplyName . ' ' : '') . '<' . $replyEmail . '>';
    }
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'X-Mailer: PHP/' . PHP_VERSION;

    return mail(ADMIN_EMAIL, '=?UTF-8?B?' . base64_encode($safeSubject) . '?=', $body, implode("\r\n", $headers));
}
