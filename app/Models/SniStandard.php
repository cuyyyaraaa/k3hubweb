<?php

namespace App\Models;

use Database\Factories\SniStandardFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read SniStandard|null $replacedBy
 * @property-read Collection<int, SniStandard> $replacements
 */
class SniStandard extends BaseK3Document
{
    /** @use HasFactory<SniStandardFactory> */
    use HasFactory;

    protected $table = 'sni_standards';

    public static function catalogKey(): string
    {
        return 'sni';
    }

    public static function catalogLabel(): string
    {
        return 'Daftar SNI Bidang K3';
    }

    public static function catalogShortLabel(): string
    {
        return 'SNI';
    }

    public static function publicIndexRouteName(): string
    {
        return 'sni.index';
    }

    public static function publicShowRouteName(): string
    {
        return 'sni.show';
    }

    public static function publicStreamRouteName(): string
    {
        return 'sni.berkas';
    }

    public function isExternal(): bool
    {
        return $this->file_path === null && $this->external_url !== null;
    }

    /**
     * @return BelongsTo<SniStandard, $this>
     */
    public function replacedBy(): BelongsTo
    {
        return $this->belongsTo(self::class, 'replaced_by_id');
    }

    /**
     * @return HasMany<SniStandard, $this>
     */
    public function replacements(): HasMany
    {
        return $this->hasMany(self::class, 'replaced_by_id');
    }
}
