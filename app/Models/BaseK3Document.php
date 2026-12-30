<?php

namespace App\Models;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\MorphToMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

/**
 * @property int $id
 * @property int $category_id
 * @property int|null $created_by
 * @property int|null $replaced_by_id
 * @property string $title
 * @property string|null $document_number
 * @property int|null $year
 * @property DocumentLegalStatus $legal_status
 * @property string|null $legal_note
 * @property string|null $abstract
 * @property string|null $file_path
 * @property int|null $file_size
 * @property string|null $external_url
 * @property bool $is_internal_only
 * @property string $slug
 * @property string|null $meta_title
 * @property string|null $meta_description
 * @property ContentStatus $status
 * @property CarbonInterface|null $published_at
 * @property int $view_count
 * @property int $download_count
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Category $category
 * @property-read User|null $creator
 * @property-read Collection<int, Tag> $tags
 */
#[Fillable([
    'category_id',
    'created_by',
    'replaced_by_id',
    'title',
    'document_number',
    'year',
    'legal_status',
    'legal_note',
    'abstract',
    'file_path',
    'file_size',
    'external_url',
    'is_internal_only',
    'slug',
    'meta_title',
    'meta_description',
    'status',
    'published_at',
    'view_count',
    'download_count',
])]
abstract class BaseK3Document extends Model
{
    abstract public static function catalogKey(): string;

    abstract public static function catalogLabel(): string;

    abstract public static function catalogShortLabel(): string;

    abstract public static function publicIndexRouteName(): string;

    abstract public static function publicShowRouteName(): string;

    abstract public static function publicStreamRouteName(): string;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'legal_status' => DocumentLegalStatus::class,
            'file_size' => 'integer',
            'is_internal_only' => 'boolean',
            'status' => ContentStatus::class,
            'published_at' => 'datetime',
            'view_count' => 'integer',
            'download_count' => 'integer',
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
     * @return MorphToMany<Tag, $this>
     */
    public function tags(): MorphToMany
    {
        return $this->morphToMany(Tag::class, 'taggable', 'content_tags');
    }

    /**
     * @return MorphMany<UserFavorite, $this>
     */
    public function favorites(): MorphMany
    {
        return $this->morphMany(UserFavorite::class, 'favoritable');
    }

    /**
     * @param  Builder<static>  $query
     */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', ContentStatus::Published);
    }

    /**
     * @param  Builder<static>  $query
     */
    public function scopeVisibleTo(Builder $query, ?User $user): void
    {
        if (! ($user instanceof User && $user->isApproved())) {
            $query->where('is_internal_only', false);
        }
    }

    public function isPublished(): bool
    {
        return $this->status === ContentStatus::Published;
    }

    public function hasStoredFile(): bool
    {
        if ($this->file_path === null || $this->file_path === '') {
            return false;
        }

        // Di penyimpanan cloud, cek keberadaan berkas satu per satu memperlambat halaman daftar.
        return config('filesystems.disks.local.driver') === 's3'
            || Storage::disk('local')->exists($this->file_path);
    }

    public function isExternal(): bool
    {
        return $this->external_url !== null && ! $this->hasStoredFile();
    }

    public function isPublicDownloadable(): bool
    {
        return $this->isPublished() && ! $this->is_internal_only && $this->hasStoredFile();
    }

    public function isAccessibleBy(?User $user): bool
    {
        if (! $this->isPublished()) {
            return $user !== null && $user->isAdmin() && $user->isApproved();
        }

        if (! $this->hasStoredFile()) {
            return false;
        }

        if (! $this->is_internal_only) {
            return true;
        }

        return $user !== null && $user->isApproved();
    }

    public function publicShowUrl(): string
    {
        return route(static::publicShowRouteName(), $this->slug);
    }

    public function publicStreamUrl(): string
    {
        return route(static::publicStreamRouteName(), $this->slug);
    }
}
