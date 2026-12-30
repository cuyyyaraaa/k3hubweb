<?php

namespace App\Models;

use App\Enums\UserStatus;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Laravel\Fortify\Contracts\PasskeyUser;
use Laravel\Fortify\PasskeyAuthenticatable;
use Laravel\Fortify\TwoFactorAuthenticatable;

/**
 * @property int $id
 * @property int|null $role_id
 * @property bool $is_writer
 * @property bool $is_reviewer
 * @property string $name
 * @property string $email
 * @property string|null $identity_number
 * @property string|null $unit_kerja
 * @property UserStatus $status
 * @property string|null $status_reason
 * @property int|null $approved_by
 * @property Carbon|null $approved_at
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Role|null $role
 * @property-read User|null $approver
 */
#[Fillable([
    'role_id',
    'is_writer',
    'is_reviewer',
    'name',
    'email',
    'identity_number',
    'unit_kerja',
    'status',
    'status_reason',
    'approved_by',
    'approved_at',
    'password',
])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable implements PasskeyUser
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, PasskeyAuthenticatable, TwoFactorAuthenticatable;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'status' => UserStatus::class,
            'is_writer' => 'boolean',
            'is_reviewer' => 'boolean',
            'approved_at' => 'datetime',
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Role, $this>
     */
    public function role(): BelongsTo
    {
        return $this->belongsTo(Role::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(self::class, 'approved_by');
    }

    /**
     * @return HasMany<UserFavorite, $this>
     */
    public function favorites(): HasMany
    {
        return $this->hasMany(UserFavorite::class);
    }

    /**
     * @return HasMany<Article, $this>
     */
    public function articles(): HasMany
    {
        return $this->hasMany(Article::class, 'created_by');
    }

    /**
     * @return HasMany<AuditLog, $this>
     */
    public function auditLogs(): HasMany
    {
        return $this->hasMany(AuditLog::class);
    }

    public function isAdmin(): bool
    {
        return $this->role?->name === Role::ADMIN;
    }

    public function isWriter(): bool
    {
        return ! $this->isAdmin() && (bool) $this->is_writer;
    }

    public function isReviewer(): bool
    {
        return ! $this->isAdmin() && (bool) $this->is_reviewer;
    }

    public function canAccessEditorialPanel(): bool
    {
        return $this->isAdmin() || $this->isWriter() || $this->isReviewer();
    }

    public function isMember(): bool
    {
        return $this->role?->name === Role::MEMBER;
    }

    public function isApproved(): bool
    {
        return $this->status === UserStatus::Active;
    }

    public function isPending(): bool
    {
        return $this->status === UserStatus::Pending;
    }

    public function isRejected(): bool
    {
        return $this->status === UserStatus::Rejected;
    }

    public function isSuspended(): bool
    {
        return $this->status === UserStatus::Suspended;
    }

    public function canDownload(BaseK3Document $document): bool
    {
        return $document->isAccessibleBy($this);
    }

    public function approve(self $admin): void
    {
        $this->update([
            'status' => UserStatus::Active,
            'status_reason' => null,
            'approved_by' => $admin->id,
            'approved_at' => now(),
        ]);
    }

    public function reject(self $admin, string $reason): void
    {
        $this->update([
            'status' => UserStatus::Rejected,
            'status_reason' => $reason,
            'approved_by' => $admin->id,
            'approved_at' => now(),
        ]);
    }

    public function suspend(self $admin, string $reason): void
    {
        $this->update([
            'status' => UserStatus::Suspended,
            'status_reason' => $reason,
            'approved_by' => $admin->id,
            'approved_at' => now(),
        ]);
    }
}
