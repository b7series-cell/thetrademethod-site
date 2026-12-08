<?php
/* Retired 2026-12-07: the analytics dashboard moved to a private Claude page.
   Kept only so the old copy on the server stops serving data. */
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
http_response_code(410);
echo json_encode(['error' => 'gone']);
