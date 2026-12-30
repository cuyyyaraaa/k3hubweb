<?php

namespace App\Models;

use Database\Factories\CategoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $parent_id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Category|null $parent
 */
#[Fillable(['parent_id', 'name', 'slug', 'description', 'sort_order'])]
class Category extends Model
{
    /** @use HasFactory<CategoryFactory> */
    use HasFactory;

    /**
     * @return BelongsTo<Category, $this>
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    /**
     * @return HasMany<Category, $this>
     */
    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id')->orderBy('sort_order');
    }

    /**
     * @return HasMany<Regulation, $this>
     */
    public function regulations(): HasMany
    {
        return $this->hasMany(Regulation::class);
    }

    /**
     * @return HasMany<SniStandard, $this>
     */
    public function sniStandards(): HasMany
    {
        return $this->hasMany(SniStandard::class);
    }

    /**
     * @return HasMany<SkkniStandard, $this>
     */
    public function skkniStandards(): HasMany
    {
        return $this->hasMany(SkkniStandard::class);
    }

    /**
     * @return HasMany<EducationMaterial, $this>
     */
    public function educationMaterials(): HasMany
    {
        return $this->hasMany(EducationMaterial::class);
    }

    public function hasRelatedDocuments(): bool
    {
        return $this->regulations()->exists()
            || $this->sniStandards()->exists()
            || $this->skkniStandards()->exists()
            || $this->educationMaterials()->exists();
    }

    /**
     * @return HasMany<Article, $this>
     */
    public function articles(): HasMany
    {
        return $this->hasMany(Article::class);
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeParentsOnly(Builder $query): Builder
    {
        return $query->whereNull('parent_id')->orderBy('sort_order');
    }

    /**
     * Resolve a category and its direct child IDs by slug.
     *
     * @return list<int>|null
     */
    public static function familyIdsBySlug(string $slug): ?array
    {
        if ($slug === '') {
            return null;
        }

        $category = self::query()
            ->where('slug', $slug)
            ->with('children:id,parent_id')
            ->first();

        if (! $category instanceof self) {
            return null;
        }

        /** @var list<int> $ids */
        $ids = collect([$category->id])
            ->merge($category->children->pluck('id'))
            ->map(static fn (mixed $id): int => (int) $id)
            ->values()
            ->all();

        return $ids;
    }
}
