<?php

/*
 * Titik masuk Vercel. Sistem berkas di Vercel hanya bisa ditulis di /tmp,
 * jadi folder storage dan cache Laravel dialihkan ke sana.
 */

$storagePath = '/tmp/storage';

foreach (['app/private', 'app/public', 'framework/cache/data', 'framework/sessions', 'framework/views', 'logs'] as $directory) {
    if (! is_dir("{$storagePath}/{$directory}")) {
        mkdir("{$storagePath}/{$directory}", 0755, true);
    }
}

$runtimePaths = [
    'LARAVEL_STORAGE_PATH' => $storagePath,
    'APP_CONFIG_CACHE' => '/tmp/config.php',
    'APP_EVENTS_CACHE' => '/tmp/events.php',
    'APP_PACKAGES_CACHE' => '/tmp/packages.php',
    'APP_ROUTES_CACHE' => '/tmp/routes.php',
    'APP_SERVICES_CACHE' => '/tmp/services.php',
];

foreach ($runtimePaths as $name => $path) {
    $_ENV[$name] = $path;
    $_SERVER[$name] = $path;
}

$_SERVER['SCRIPT_NAME'] = '/index.php';

require __DIR__.'/../public/index.php';
