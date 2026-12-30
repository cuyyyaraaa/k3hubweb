<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SaveRoutineProgramRequest;
use App\Models\AuditLog;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use App\Models\User;
use App\Services\RoutineSessionSyncService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class RoutineProgramController extends Controller
{
    public function __construct(
        private RoutineSessionSyncService $syncService,
    ) {}

    public function store(SaveRoutineProgramRequest $request): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $program = RoutineProgram::query()->create([
            'name' => $validated['name'],
            'slug' => $this->generateUniqueSlug((string) $validated['name']),
            'description' => $validated['description'] ?? null,
            'schedule_day' => $validated['schedule_day'] ?? null,
            'schedule_time' => $validated['schedule_time'] ?? null,
            'recurrence' => $validated['recurrence'],
            'default_location' => $validated['default_location'] ?? null,
            'default_meeting_url' => ($validated['default_meeting_url'] ?? null) ?: null,
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        AuditLog::record(
            action: 'routine_program.created',
            auditable: $program,
            details: ['name' => $program->name],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Program rutin '{$program->name}' berhasil ditambahkan."]);

        return back();
    }

    public function update(SaveRoutineProgramRequest $request, RoutineProgram $routineProgram): RedirectResponse
    {
        /** @var array<string, mixed> $validated */
        $validated = $request->validated();
        /** @var User $admin */
        $admin = $request->user();

        $routineProgram->update([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'schedule_day' => $validated['schedule_day'] ?? null,
            'schedule_time' => $validated['schedule_time'] ?? null,
            'recurrence' => $validated['recurrence'],
            'default_location' => $validated['default_location'] ?? null,
            'default_meeting_url' => ($validated['default_meeting_url'] ?? null) ?: null,
            'is_active' => (bool) ($validated['is_active'] ?? true),
            'sort_order' => (int) ($validated['sort_order'] ?? 0),
        ]);

        AuditLog::record(
            action: 'routine_program.updated',
            auditable: $routineProgram,
            details: ['name' => $routineProgram->name],
            actor: $admin,
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => "Program rutin '{$routineProgram->name}' berhasil diperbarui."]);

        return back();
    }

    public function destroy(Request $request, RoutineProgram $routineProgram): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();
        $name = $routineProgram->name;

        DB::transaction(function () use ($routineProgram, $admin, $name): void {
            $routineProgram->sessions()->each(function (RoutineSession $session): void {
                $this->syncService->cleanupBeforeSessionDelete($session, false);
            });

            AuditLog::record(
                action: 'routine_program.deleted',
                auditable: $routineProgram,
                details: ['name' => $name],
                actor: $admin,
            );

            $routineProgram->delete();
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => "Program rutin '{$name}' beserta seluruh sesinya telah dihapus."]);

        return back();
    }

    private function generateUniqueSlug(string $name): string
    {
        $base = Str::slug($name) ?: 'program-rutin';
        $slug = $base;
        $counter = 2;

        while (RoutineProgram::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
