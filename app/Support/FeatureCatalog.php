<?php

namespace App\Support;

use App\Enums\FeatureStatus;

/**
 * Membaca peta fitur dari config/k3hub_fitur.php.
 *
 * @phpstan-type RawFeature array{no: string, label: string, slug?: string, description?: string, status?: string, temank3?: bool, children?: list<array<string, mixed>>}
 * @phpstan-type FeatureNode array{no: string, label: string, status: string, status_label: string, children: list<array<string, mixed>>}
 * @phpstan-type FeatureGroup array{no: string, label: string, status: string, status_label: string, children: list<array<string, mixed>>, slug: string, description: string, has_temank3: bool}
 */
class FeatureCatalog
{
    /**
     * @return list<FeatureGroup>
     */
    public static function services(): array
    {
        /** @var list<RawFeature> $services */
        $services = config('k3hub_fitur.layanan', []);

        return array_map(self::group(...), $services);
    }

    /**
     * @return FeatureGroup|null
     */
    public static function findService(string $slug): ?array
    {
        foreach (self::services() as $service) {
            if ($service['slug'] === $slug) {
                return $service;
            }
        }

        return null;
    }

    /**
     * @return FeatureGroup
     */
    public static function single(string $key): array
    {
        /** @var RawFeature|null $feature */
        $feature = config("k3hub_fitur.{$key}");

        return self::group($feature ?? abort(404));
    }

    /**
     * Ringkasan menu Layanan K3 untuk navigasi publik.
     *
     * @return list<array{slug: string, label: string, description: string, status: string, status_label: string}>
     */
    public static function serviceMenu(): array
    {
        return array_map(
            static fn (array $service): array => [
                'slug' => $service['slug'],
                'label' => $service['label'],
                'description' => $service['description'],
                'status' => $service['status'],
                'status_label' => $service['status_label'],
            ],
            self::services(),
        );
    }

    /**
     * @param  RawFeature  $feature
     * @return FeatureGroup
     */
    private static function group(array $feature): array
    {
        return [
            ...self::node($feature),
            'slug' => $feature['slug'] ?? '',
            'description' => $feature['description'] ?? '',
            'has_temank3' => $feature['temank3'] ?? false,
        ];
    }

    /**
     * @param  RawFeature  $feature
     * @return FeatureNode
     */
    private static function node(array $feature): array
    {
        $status = FeatureStatus::from($feature['status'] ?? FeatureStatus::NotStarted->value);

        /** @var list<RawFeature> $children */
        $children = $feature['children'] ?? [];

        return [
            'no' => $feature['no'],
            'label' => $feature['label'],
            'status' => $status->value,
            'status_label' => $status->label(),
            'children' => array_map(self::node(...), $children),
        ];
    }
}
