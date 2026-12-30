<?php

namespace App\Http\Controllers\Admin;

use App\Enums\UserStatus;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $status = trim((string) $request->string('status'));
        $unitKerja = trim((string) $request->string('unit_kerja'));
        $roleFilter = trim((string) $request->string('role'));

        $query = User::query()->with(['role:id,name,label', 'approver:id,name']);

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('name', "%{$q}%")
                    ->orWhereLike('email', "%{$q}%")
                    ->orWhereLike('identity_number', "%{$q}%");
            });
        }

        if ($status !== '' && $status !== 'all') {
            $query->where('status', $status);
        }

        if ($unitKerja !== '') {
            $query->where('unit_kerja', $unitKerja);
        }

        if ($roleFilter === 'writer') {
            $query->where('is_writer', true)
                ->whereHas('role', static fn (Builder $builder): Builder => $builder->where('name', Role::MEMBER));
        } elseif ($roleFilter === 'reviewer') {
            $query->where('is_reviewer', true)
                ->whereHas('role', static fn (Builder $builder): Builder => $builder->where('name', Role::MEMBER));
        } elseif ($roleFilter !== '') {
            $query->whereHas('role', static fn (Builder $builder): Builder => $builder->where('name', $roleFilter));
        }

        $users = $query
            ->orderByRaw("CASE WHEN status = 'pending' THEN 0 ELSE 1 END")
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (User $u): array => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'identity_number' => $u->identity_number,
                'unit_kerja' => $u->unit_kerja,
                'status' => $u->status->value,
                'status_label' => $u->status->label(),
                'status_reason' => $u->status_reason,
                'role' => $u->role?->name,
                'role_label' => $u->role?->label,
                'is_admin' => $u->isAdmin(),
                'is_writer' => $u->isWriter(),
                'is_reviewer' => $u->isReviewer(),
                'approver_name' => $u->approver?->name,
                'approved_at' => $u->approved_at?->translatedFormat('d M Y, H:i'),
                'created_at' => $u->created_at?->translatedFormat('d M Y, H:i'),
            ]);

        return Inertia::render('admin/users/index', [
            'users' => $users,
            'counts' => [
                'all' => User::query()->count(),
                'pending' => User::query()->where('status', UserStatus::Pending->value)->count(),
                'active' => User::query()->where('status', UserStatus::Active->value)->count(),
                'rejected' => User::query()->where('status', UserStatus::Rejected->value)->count(),
                'suspended' => User::query()->where('status', UserStatus::Suspended->value)->count(),
            ],
            'unitKerjaOptions' => config('k3hub.unit_kerja_options', []),
            'roleFilterOptions' => [
                ['value' => Role::ADMIN, 'label' => 'Administrator Direktorat'],
                ['value' => Role::MEMBER, 'label' => 'Pegawai / Penguji K3'],
                ['value' => 'writer', 'label' => 'Tugas Tambahan: Writer'],
                ['value' => 'reviewer', 'label' => 'Tugas Tambahan: Reviewer'],
            ],
            'filters' => [
                'q' => $q,
                'status' => $status,
                'unit_kerja' => $unitKerja,
                'role' => $roleFilter,
            ],
            'temporaryPasswordNotice' => $request->session()->get('temporary_password_notice'),
        ]);
    }

    public function approve(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();
        $user->approve($admin);

        AuditLog::record(
            action: 'user.approved',
            auditable: $user,
            details: ['name' => $user->name, 'email' => $user->email],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Akun {$user->name} telah disetujui dan diaktifkan."]);

        return back();
    }

    public function reject(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        if ($user->id === $admin->id) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'Anda tidak dapat menolak akun Anda sendiri.']);

            return back();
        }

        /** @var array{status_reason: string} $validated */
        $validated = $request->validate([
            'status_reason' => ['required', 'string', 'min:5', 'max:500'],
        ]);

        $user->reject($admin, $validated['status_reason']);
        $this->invalidateUserSessions($user);

        AuditLog::record(
            action: 'user.rejected',
            auditable: $user,
            details: ['name' => $user->name, 'reason' => $validated['status_reason']],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'warning', 'message' => "Pendaftaran {$user->name} ditolak."]);

        return back();
    }

    public function suspend(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        if ($user->id === $admin->id) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'Anda tidak dapat menonaktifkan akun Anda sendiri.']);

            return back();
        }

        /** @var array{status_reason: string} $validated */
        $validated = $request->validate([
            'status_reason' => ['required', 'string', 'min:5', 'max:500'],
        ]);

        $user->suspend($admin, $validated['status_reason']);
        $this->invalidateUserSessions($user);

        AuditLog::record(
            action: 'user.suspended',
            auditable: $user,
            details: ['name' => $user->name, 'reason' => $validated['status_reason']],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'warning', 'message' => "Akun {$user->name} dinonaktifkan."]);

        return back();
    }

    public function reactivate(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();
        $user->approve($admin);

        AuditLog::record(
            action: 'user.reactivated',
            auditable: $user,
            details: ['name' => $user->name],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Akun {$user->name} telah diaktifkan kembali."]);

        return back();
    }

    public function resetPassword(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        /** @var array{temporary_password?: string|null} $validated */
        $validated = $request->validate([
            'temporary_password' => ['nullable', 'string', Password::defaults(), 'max:64'],
        ]);

        $temporaryPassword = ! empty($validated['temporary_password'])
            ? $validated['temporary_password']
            : 'K3Hub#'.Str::upper(Str::random(4)).Str::lower(Str::random(3)).random_int(10, 99);

        $user->update([
            'password' => Hash::make($temporaryPassword),
        ]);
        $this->invalidateUserSessions($user);

        AuditLog::record(
            action: 'user.password_reset',
            auditable: $user,
            details: ['name' => $user->name, 'email' => $user->email],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Kata sandi sementara untuk {$user->name} berhasil dibuat."]);

        return back()->with('temporary_password_notice', [
            'userName' => $user->name,
            'email' => $user->email,
            'password' => $temporaryPassword,
        ]);
    }

    public function toggleRole(Request $request, User $user): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        if ($user->id === $admin->id) {
            Inertia::flash('toast', ['type' => 'error', 'message' => 'Anda tidak dapat mengubah peran akun Anda sendiri.']);

            return back();
        }

        if ($request->hasAny(['role', 'is_writer', 'is_reviewer'])) {
            /** @var array{role: string, is_writer?: bool, is_reviewer?: bool} $validated */
            $validated = $request->validate([
                'role' => ['required', 'string', Rule::in([Role::ADMIN, Role::MEMBER])],
                'is_writer' => ['boolean'],
                'is_reviewer' => ['boolean'],
            ]);
            $targetRoleName = $validated['role'];
            $isWriter = $targetRoleName === Role::MEMBER && (bool) ($validated['is_writer'] ?? false);
            $isReviewer = $targetRoleName === Role::MEMBER && (bool) ($validated['is_reviewer'] ?? false);
        } else {
            $targetRoleName = $user->isAdmin() ? Role::MEMBER : Role::ADMIN;
            $isWriter = false;
            $isReviewer = false;
        }

        $adminRole = Role::query()->where('name', Role::ADMIN)->firstOrFail();
        $targetRole = Role::query()->where('name', $targetRoleName)->firstOrFail();

        if ($user->isAdmin() && $targetRoleName !== Role::ADMIN) {
            $otherAdmins = User::query()
                ->where('role_id', $adminRole->id)
                ->where('status', UserStatus::Active->value)
                ->where('id', '!=', $user->id)
                ->count();

            if ($otherAdmins === 0) {
                Inertia::flash('toast', ['type' => 'error', 'message' => 'Minimal harus ada satu Administrator aktif pada sistem.']);

                return back();
            }
        }

        $previousRoleName = $user->role?->name;

        $user->update([
            'role_id' => $targetRole->id,
            'is_writer' => $isWriter,
            'is_reviewer' => $isReviewer,
        ]);

        $auditAction = match ($targetRoleName) {
            Role::ADMIN => 'user.promoted_admin',
            Role::MEMBER => $previousRoleName === Role::ADMIN ? 'user.demoted_member' : 'user.role_updated',
            default => 'user.role_updated',
        };

        AuditLog::record(
            action: $auditAction,
            auditable: $user,
            details: [
                'name' => $user->name,
                'previous_role' => $previousRoleName,
                'new_role' => $targetRoleName,
                'is_writer' => $isWriter,
                'is_reviewer' => $isReviewer,
            ],
            actor: $admin,
        );

        $addonLabels = array_filter([
            $isWriter ? 'Writer' : null,
            $isReviewer ? 'Reviewer' : null,
        ]);
        $addonSuffix = $addonLabels !== [] ? ' ('.implode(' & ', $addonLabels).')' : '';

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "{$user->name} ditetapkan sebagai {$targetRole->label}{$addonSuffix}.",
        ]);

        return back();
    }

    private function invalidateUserSessions(User $user): void
    {
        $user->forceFill([
            'remember_token' => Str::random(60),
        ])->save();

        if (config('session.driver') === 'database') {
            $connection = config('session.connection');
            $table = (string) config('session.table', 'sessions');

            DB::connection(is_string($connection) ? $connection : null)
                ->table($table)
                ->where('user_id', $user->id)
                ->delete();
        }
    }
}
