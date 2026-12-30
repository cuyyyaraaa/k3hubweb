<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\BaseK3Document;
use App\Models\RoutineSession;
use App\Support\FeatureCatalog;
use App\Support\K3DocumentCatalog;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $staticUrls = [
            route('home'),
            route('layanan.index'),
            ...array_map(
                static fn (array $service): string => route('layanan.show', $service['slug']),
                FeatureCatalog::services(),
            ),
            route('data-hasil-pengujian'),
            route('regulasi.index'),
            route('sop-layanan'),
            route('sni.index'),
            route('skkni.index'),
            route('jejaring-k3'),
            route('artikel.index'),
            route('pembinaan.p2hivaids'),
            route('pembinaan.kie-k3'),
            route('edukasi.index'),
            route('struktur-organisasi'),
            route('tentang'),
            route('hubungi-kami'),
            route('bantuan'),
            route('faq'),
        ];

        $xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];

        foreach ($staticUrls as $url) {
            $xml[] = '<url><loc>'.e($url).'</loc><changefreq>weekly</changefreq></url>';
        }

        foreach (K3DocumentCatalog::allModelClasses() as $modelClass) {
            $docs = $modelClass::query()
                ->published()
                ->visibleTo(null)
                ->select(['slug', 'updated_at'])
                ->latest('updated_at')
                ->get();

            /** @var BaseK3Document $doc */
            foreach ($docs as $doc) {
                $xml[] = '<url><loc>'.e($doc->publicShowUrl()).'</loc><lastmod>'.($doc->updated_at?->toAtomString() ?? now()->toAtomString()).'</lastmod></url>';
            }
        }

        $sessions = RoutineSession::query()
            ->published()
            ->select(['slug', 'updated_at'])
            ->latest('updated_at')
            ->get();

        foreach ($sessions as $session) {
            $xml[] = '<url><loc>'.e(route('edukasi.session.show', $session->slug)).'</loc><lastmod>'.($session->updated_at?->toAtomString() ?? now()->toAtomString()).'</lastmod></url>';
        }

        $articles = Article::query()
            ->published()
            ->select(['slug', 'updated_at'])
            ->latest('updated_at')
            ->get();

        foreach ($articles as $article) {
            $xml[] = '<url><loc>'.e(route('artikel.show', $article->slug)).'</loc><lastmod>'.($article->updated_at?->toAtomString() ?? now()->toAtomString()).'</lastmod></url>';
        }

        $xml[] = '</urlset>';

        return response(implode("\n", $xml), 200, [
            'Content-Type' => 'application/xml',
        ]);
    }
}
