<?php

namespace App\Models;

use Database\Factories\RegulationFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read Regulation|null $replacedBy
 * @property-read Collection<int, Regulation> $replacements
 */
class Regulation extends BaseK3Document
{
    /** @use HasFactory<RegulationFactory> */
    use HasFactory;

    protected $table = 'regulations';

    public static function catalogKey(): string
    {
        return 'regulasi';
    }

    public static function catalogLabel(): string
    {
        return 'Regulasi K3';
    }

    public static function catalogShortLabel(): string
    {
        return 'Regulasi';
    }

    public static function publicIndexRouteName(): string
    {
        return 'regulasi.index';
    }

    public static function publicShowRouteName(): string
    {
        return 'regulasi.show';
    }

    public static function publicStreamRouteName(): string
    {
        return 'regulasi.berkas';
    }

    /**
     * @return BelongsTo<Regulation, $this>
     */
    public function replacedBy(): BelongsTo
    {
        return $this->belongsTo(self::class, 'replaced_by_id');
    }

    /**
     * @return HasMany<Regulation, $this>
     */
    public function replacements(): HasMany
    {
        return $this->hasMany(self::class, 'replaced_by_id');
    }
}
