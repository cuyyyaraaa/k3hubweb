<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Support\FeatureCatalog;
use Inertia\Inertia;
use Inertia\Response;

class K3ServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('layanan/index', [
            'services' => FeatureCatalog::services(),
        ]);
    }

    public function show(string $slug): Response
    {
        return Inertia::render('layanan/show', [
            'section' => 'layanan',
            'feature' => FeatureCatalog::findService($slug) ?? abort(404),
        ]);
    }

    public function testResults(): Response
    {
        return Inertia::render('layanan/show', [
            'section' => 'data-hasil',
            'feature' => FeatureCatalog::single('data_hasil_pengujian'),
        ]);
    }
}
