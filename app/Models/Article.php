<?php

namespace App\Models;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use Database\Factories\ArticleFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\MorphToMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int|null $category_id
 * @property int|null $created_by
 * @property string $title
 * @property ArticleType $type
 * @property string $content
 * @property string|null $excerpt
 * @property string|null $cover_image
 * @property Carbon|null $event_date
 * @property string|null $location
 * @property string $slug
 * @property string|null $meta_title
 * @property string|null $meta_description
 * @property ContentStatus $status
 * @property Carbon|null $published_at
 * @property Carbon|null $submitted_at
 * @property int|null $reviewed_by
 * @property Carbon|null $reviewed_at
 * @property string|null $review_notes
 * @property int $view_count
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Category|null $category
 * @property-read User|null $creator
 * @property-read User|null $reviewer
 */
#[Fillable([
    'category_id',
    'created_by',
    'title',
    'type',
    'content',
    'excerpt',
    'cover_image',
    'event_date',
    'location',
    'slug',
    'meta_title',
    'meta_description',
    'status',
    'published_at',
    'submitted_at',
    'reviewed_by',
    'reviewed_at',
    'review_notes',
    'view_count',
])]
class Article extends Model
{
    /** @use HasFactory<ArticleFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'type' => ArticleType::class,
            'event_date' => 'date',
            'status' => ContentStatus::class,
            'published_at' => 'datetime',
            'submitted_at' => 'datetime',
            'reviewed_at' => 'datetime',
            'view_count' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    /**
     * @return MorphToMany<Tag, $this>
     */
    public function tags(): MorphToMany
    {
        return $this->morphToMany(Tag::class, 'taggable', 'content_tags');
    }

    /**
     * @return HasOne<RoutineSession, $this>
     */
    public function routineSession(): HasOne
    {
        return $this->hasOne(RoutineSession::class, 'article_id');
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', ContentStatus::Published);
    }
}
