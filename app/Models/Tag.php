<?php

namespace App\Models;

use Database\Factories\TagFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphToMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'slug'])]
class Tag extends Model
{
    /** @use HasFactory<TagFactory> */
    use HasFactory;

    /**
     * @return MorphToMany<Regulation, $this>
     */
    public function regulations(): MorphToMany
    {
        return $this->morphedByMany(Regulation::class, 'taggable', 'content_tags');
    }

    /**
     * @return MorphToMany<SniStandard, $this>
     */
    public function sniStandards(): MorphToMany
    {
        return $this->morphedByMany(SniStandard::class, 'taggable', 'content_tags');
    }

    /**
     * @return MorphToMany<SkkniStandard, $this>
     */
    public function skkniStandards(): MorphToMany
    {
        return $this->morphedByMany(SkkniStandard::class, 'taggable', 'content_tags');
    }

    /**
     * @return MorphToMany<EducationMaterial, $this>
     */
    public function educationMaterials(): MorphToMany
    {
        return $this->morphedByMany(EducationMaterial::class, 'taggable', 'content_tags');
    }

    /**
     * @return MorphToMany<Article, $this>
     */
    public function articles(): MorphToMany
    {
        return $this->morphedByMany(Article::class, 'taggable', 'content_tags');
    }
}
