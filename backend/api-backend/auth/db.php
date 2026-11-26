<?php
declare(strict_types=1);

// Load simple KEY=VALUE .env file without Composer or dotenv.
function load_nexgen_env(string $path): void
{
    if (!is_file($path) || !is_readable($path)) {
        throw new RuntimeException('.env file is missing or unreadable.');
    }

    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || substr($line, 0, 1) === '#') continue;
        if (substr($line, 0, 7) === 'export ') $line = trim(substr($line, 7));
        $pos = strpos($line, '=');
        if ($pos === false) continue;
        $key = trim(substr($line, 0, $pos));
        $value = trim(substr($line, $pos + 1));
        if ($key === '') continue;
        if (strlen($value) >= 2 && (($value[0] === '"' && $value[-1] === '"') || ($value[0] === "'" && $value[-1] === "'"))) {
            $value = substr($value, 1, -1);
        }
        if (getenv($key) === false) putenv($key . '=' . $value);
    }
}

load_nexgen_env(dirname(__DIR__) . '/.env');

$host = getenv('DB_HOST') ?: 'localhost';
$user = getenv('DB_USER') ?: '';
$pass = getenv('DB_PASS') ?: '';
$db   = getenv('DB_NAME') ?: '';

if ($user === '' || $db === '') {
    throw new RuntimeException('Database configuration missing. Check DB_NAME and DB_USER in .env.');
}

mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
$conn = new mysqli($host, $user, $pass, $db);
$conn->set_charset('utf8mb4');
