<?php

namespace App\Models;

use App\Enums\RoutineRecurrence;
use Database\Factories\RoutineProgramFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property string|null $schedule_day
 * @property string|null $schedule_time
 * @property RoutineRecurrence $recurrence
 * @property string|null $default_location
 * @property string|null $default_meeting_url
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read int|null $sessions_count
 * @property-read int|null $published_sessions_count
 * @property-read Collection<int, RoutineSession> $sessions
 */
#[Fillable([
    'name',
    'slug',
    'description',
    'schedule_day',
    'schedule_time',
    'recurrence',
    'default_location',
    'default_meeting_url',
    'is_active',
    'sort_order',
])]
class RoutineProgram extends Model
{
    /** @use HasFactory<RoutineProgramFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'recurrence' => RoutineRecurrence::class,
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * @return HasMany<RoutineSession, $this>
     */
    public function sessions(): HasMany
    {
        return $this->hasMany(RoutineSession::class)->orderByDesc('session_date');
    }

    /**
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_active', true)->orderBy('sort_order')->orderBy('name');
    }

    public function scheduleSummary(): string
    {
        $parts = array_filter([
            $this->recurrence->label(),
            $this->schedule_day,
            $this->schedule_time,
        ]);

        return $parts !== [] ? implode(' • ', $parts) : $this->recurrence->label();
    }
}
