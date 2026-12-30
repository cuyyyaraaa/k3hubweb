<?php

namespace App\Models;

use Database\Factories\SkkniStandardFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read SkkniStandard|null $replacedBy
 * @property-read Collection<int, SkkniStandard> $replacements
 */
class SkkniStandard extends BaseK3Document
{
    /** @use HasFactory<SkkniStandardFactory> */
    use HasFactory;

    protected $table = 'skkni_standards';

    public static function catalogKey(): string
    {
        return 'skkni';
    }

    public static function catalogLabel(): string
    {
        return 'Daftar SKKNI Bidang K3';
    }

    public static function catalogShortLabel(): string
    {
        return 'SKKNI';
    }

    public static function publicIndexRouteName(): string
    {
        return 'skkni.index';
    }

    public static function publicShowRouteName(): string
    {
        return 'skkni.show';
    }

    public static function publicStreamRouteName(): string
    {
        return 'skkni.berkas';
    }

    /**
     * @return BelongsTo<SkkniStandard, $this>
     */
    public function replacedBy(): BelongsTo
    {
        return $this->belongsTo(self::class, 'replaced_by_id');
    }

    /**
     * @return HasMany<SkkniStandard, $this>
     */
    public function replacements(): HasMany
    {
        return $this->hasMany(self::class, 'replaced_by_id');
    }
}
