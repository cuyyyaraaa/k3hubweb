<?php

namespace App\Models;

use Database\Factories\EducationMaterialFactory;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read EducationMaterial|null $replacedBy
 * @property-read Collection<int, EducationMaterial> $replacements
 * @property-read Collection<int, RoutineSession> $routineSessions
 */
class EducationMaterial extends BaseK3Document
{
    /** @use HasFactory<EducationMaterialFactory> */
    use HasFactory;

    protected $table = 'education_materials';

    public static function catalogKey(): string
    {
        return 'edukasi';
    }

    public static function catalogLabel(): string
    {
        return 'Materi Edukasi K3';
    }

    public static function catalogShortLabel(): string
    {
        return 'Edukasi';
    }

    public static function publicIndexRouteName(): string
    {
        return 'edukasi.index';
    }

    public static function publicShowRouteName(): string
    {
        return 'edukasi.material.show';
    }

    public static function publicStreamRouteName(): string
    {
        return 'edukasi.material.berkas';
    }

    /**
     * @return BelongsTo<EducationMaterial, $this>
     */
    public function replacedBy(): BelongsTo
    {
        return $this->belongsTo(self::class, 'replaced_by_id');
    }

    /**
     * @return HasMany<EducationMaterial, $this>
     */
    public function replacements(): HasMany
    {
        return $this->hasMany(self::class, 'replaced_by_id');
    }

    /**
     * @return BelongsToMany<RoutineSession, $this>
     */
    public function routineSessions(): BelongsToMany
    {
        return $this->belongsToMany(RoutineSession::class, 'routine_session_education_materials')
            ->withPivot('created_at');
    }
}
