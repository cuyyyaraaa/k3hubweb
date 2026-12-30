<?php

namespace Tests\Feature\K3Hub;

use App\Support\FeatureCatalog;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class K3ServiceMenuTest extends TestCase
{
    use RefreshDatabase;

    public function test_service_index_and_every_service_page_render(): void
    {
        $services = FeatureCatalog::services();

        $this->get(route('layanan.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('layanan/index')
                ->has('services', count($services))
                ->has('k3hub.serviceMenu', count($services))
            );

        foreach ($services as $service) {
            $this->get(route('layanan.show', $service['slug']))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('layanan/show')
                    ->where('feature.label', $service['label'])
                );
        }
    }

    public function test_unknown_service_returns_not_found(): void
    {
        $this->get(route('layanan.show', 'tidak-ada'))->assertNotFound();
    }

    public function test_test_results_page_renders(): void
    {
        $this->get(route('data-hasil-pengujian'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('feature.children.0.label', 'Dashboard Visualisasi Data Hasil Pengujian')
            );
    }

    public function test_feature_status_follows_configuration(): void
    {
        config(['k3hub_fitur.data_hasil_pengujian.status' => 'progres']);

        $this->get(route('data-hasil-pengujian'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('feature.status', 'progres')
                ->where('feature.status_label', 'Sedang Dikembangkan')
            );
    }
}
