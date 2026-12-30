<?php

namespace App\Models;

use Database\Factories\HelpGuideFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $category
 * @property string $title
 * @property string $slug
 * @property string|null $summary
 * @property string $content
 * @property array<int, array{title: string, description: string}>|null $steps
 * @property int $estimated_minutes
 * @property int $sort_order
 * @property bool $is_published
 * @property int $helpful_yes
 * @property int $helpful_no
 * @property int|null $created_by
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read User|null $creator
 */
#[Fillable([
    'category',
    'title',
    'slug',
    'summary',
    'content',
    'steps',
    'estimated_minutes',
    'sort_order',
    'is_published',
    'helpful_yes',
    'helpful_no',
    'created_by',
])]
class HelpGuide extends Model
{
    /** @use HasFactory<HelpGuideFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'steps' => 'array',
            'estimated_minutes' => 'integer',
            'sort_order' => 'integer',
            'is_published' => 'boolean',
            'helpful_yes' => 'integer',
            'helpful_no' => 'integer',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * @param  Builder<self>  $query
     */
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true);
    }
}
