<?php

namespace App\Models;

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use Carbon\CarbonInterface;
use Database\Factories\RoutineSessionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

/**
 * @property int $id
 * @property int $routine_program_id
 * @property int|null $category_id
 * @property int|null $article_id
 * @property int|null $created_by
 * @property int|null $edition_number
 * @property string $title
 * @property string $slug
 * @property string|null $speaker_name
 * @property string|null $speaker_title
 * @property string|null $summary
 * @property string|null $cover_image
 * @property Carbon $session_date
 * @property string|null $start_time
 * @property string|null $end_time
 * @property string|null $location
 * @property string|null $meeting_url
 * @property RecordingType $recording_type
 * @property string|null $recording_youtube_url
 * @property string|null $recording_file_path
 * @property string|null $recording_file_name
 * @property string|null $recording_file_mime
 * @property int|null $recording_file_size
 * @property ContentStatus $status
 * @property Carbon|null $published_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read RoutineProgram $program
 * @property-read Category|null $category
 * @property-read Article|null $article
 * @property-read User|null $creator
 * @property-read Collection<int, EducationMaterial> $educationMaterials
 */
#[Fillable([
    'routine_program_id',
    'category_id',
    'article_id',
    'created_by',
    'edition_number',
    'title',
    'slug',
    'speaker_name',
    'speaker_title',
    'summary',
    'cover_image',
    'session_date',
    'start_time',
    'end_time',
    'location',
    'meeting_url',
    'recording_type',
    'recording_youtube_url',
    'recording_file_path',
    'recording_file_name',
    'recording_file_mime',
    'recording_file_size',
    'status',
    'published_at',
])]
class RoutineSession extends Model
{
    /** @use HasFactory<RoutineSessionFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'edition_number' => 'integer',
            'session_date' => 'date',
            'recording_type' => RecordingType::class,
            'recording_file_size' => 'integer',
            'status' => ContentStatus::class,
            'published_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<RoutineProgram, $this>
     */
    public function program(): BelongsTo
    {
        return $this->belongsTo(RoutineProgram::class, 'routine_program_id');
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return BelongsTo<Article, $this>
     */
    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * @return BelongsToMany<EducationMaterial, $this>
     */
    public function educationMaterials(): BelongsToMany
    {
        return $this->belongsToMany(EducationMaterial::class, 'routine_session_education_materials')
            ->withPivot('created_at');
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', ContentStatus::Published);
    }

    public function isPublished(): bool
    {
        return $this->status === ContentStatus::Published;
    }

    public function displayLabel(): string
    {
        $programName = $this->program->name ?? 'Acara Rutin';

        if ($this->edition_number !== null) {
            return "{$programName} #{$this->edition_number}";
        }

        return $programName;
    }

    public static function extractYoutubeId(?string $url): ?string
    {
        if ($url === null || trim($url) === '') {
            return null;
        }

        if (preg_match('/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i', $url, $matches) === 1) {
            return $matches[1];
        }

        return null;
    }

    public function youtubeEmbedUrl(): ?string
    {
        if ($this->recording_type !== RecordingType::Youtube) {
            return null;
        }

        $videoId = self::extractYoutubeId($this->recording_youtube_url);

        return $videoId !== null ? "https://www.youtube.com/embed/{$videoId}" : null;
    }

    public function hasStoredRecordingFile(): bool
    {
        return $this->recording_type === RecordingType::File
            && $this->recording_file_path !== null
            && $this->recording_file_path !== ''
            && Storage::disk('local')->exists($this->recording_file_path);
    }

    public function hasAvailableRecording(): bool
    {
        if ($this->recording_type === RecordingType::Youtube) {
            return $this->youtubeEmbedUrl() !== null;
        }

        if ($this->recording_type === RecordingType::File) {
            return $this->hasStoredRecordingFile();
        }

        return false;
    }

    /**
     * @return 'ongoing'|'upcoming'|'past'
     */
    public function timingStatus(?CarbonInterface $now = null): string
    {
        $now ??= now();
        $today = $now->toDateString();
        $dateStr = $this->session_date->toDateString();

        if ($dateStr < $today) {
            return 'past';
        }

        if ($dateStr > $today) {
            return 'upcoming';
        }

        $startClock = $this->normalizeClock($this->start_time);
        $endClock = $this->normalizeClock($this->end_time);

        if ($endClock !== null) {
            $endAt = Carbon::parse("{$dateStr} {$endClock}", $now->getTimezone());
            if ($now->greaterThan($endAt)) {
                return 'past';
            }
        }

        if ($startClock !== null) {
            $startAt = Carbon::parse("{$dateStr} {$startClock}", $now->getTimezone());
            if ($now->greaterThanOrEqualTo($startAt)) {
                return 'ongoing';
            }
        }

        return 'upcoming';
    }

    public function isUpcomingOrOngoing(?CarbonInterface $now = null): bool
    {
        return $this->timingStatus($now) !== 'past';
    }

    public function relativeTimeLabel(?CarbonInterface $now = null): string
    {
        $now ??= now();
        $status = $this->timingStatus($now);

        if ($status === 'ongoing') {
            return 'Sedang berlangsung';
        }

        if ($status === 'past') {
            return 'Selesai';
        }

        $days = (int) Carbon::parse($now->toDateString())
            ->diffInDays(Carbon::parse($this->session_date->toDateString()), false);

        if ($days <= 0) {
            return 'Hari ini';
        }

        if ($days === 1) {
            return 'Besok';
        }

        return "{$days} hari lagi";
    }

    private function normalizeClock(?string $clock): ?string
    {
        if ($clock === null) {
            return null;
        }

        $cleaned = str_replace('.', ':', trim($clock));
        if (preg_match('/^(\d{1,2}):(\d{2})/', $cleaned, $matches) !== 1) {
            return null;
        }

        $hour = (int) $matches[1];
        $minute = (int) $matches[2];
        if ($hour < 0 || $hour > 23 || $minute < 0 || $minute > 59) {
            return null;
        }

        return sprintf('%02d:%02d:00', $hour, $minute);
    }

    public function coverImageUrl(): ?string
    {
        return $this->cover_image ? Storage::disk('public')->url($this->cover_image) : null;
    }

    public function formattedRecordingSize(): ?string
    {
        if ($this->recording_file_size === null) {
            return null;
        }

        $bytes = $this->recording_file_size;

        if ($bytes < 1024 * 1024) {
            return number_format($bytes / 1024, 0).' KB';
        }

        return number_format($bytes / (1024 * 1024), 1).' MB';
    }
}
