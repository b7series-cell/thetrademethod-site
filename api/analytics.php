<?php
/* =====================================================================
   api/analytics.php — the numbers behind /analytics.html (private).

   Serves api/cache/analytics/data.json, which the GitHub Action
   .github/workflows/analytics-refresh.yml rebuilds every hour from
   Google Analytics + Search Console (_docs/analytics-snapshot.py) and
   uploads over SSH. The Google key lives only in GitHub secrets; it is
   never on this server and never in a browser.

   Private: needs the preview code (same config.php as notes.php).
       GET ?preview=T   (or header X-Preview-Token: T)  → the JSON
   ===================================================================== */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

function fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['error' => $msg]);
    exit;
}

$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) fail(503, 'not_configured');
$cfg = require $cfgFile;
if (!is_array($cfg)) fail(503, 'not_configured');

// Always private, even when config 'public' is true (that flag is for charts).
$tok = trim((string)($_SERVER['HTTP_X_PREVIEW_TOKEN'] ?? $_GET['preview'] ?? ''));
$ok = false;
foreach (['preview_token', 'gex_token'] as $k) {
    $want = trim((string)($cfg[$k] ?? ''));
    if ($tok !== '' && $want !== '' && hash_equals($want, $tok)) $ok = true;
}
if (!$ok) {
    usleep(400000);                       // slow down guessing
    fail(403, 'private');
}

$file = __DIR__ . '/cache/analytics/data.json';
if (!is_file($file)) fail(404, 'no_data_yet');
readfile($file);
