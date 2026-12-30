<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuditLogController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $action = trim((string) $request->string('action'));

        $query = AuditLog::query()->with('user:id,name,email');

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('action', "%{$q}%")
                    ->orWhereHas('user', static function (Builder $userQuery) use ($q): void {
                        $userQuery->whereLike('name', "%{$q}%")
                            ->orWhereLike('email', "%{$q}%");
                    });
            });
        }

        if ($action !== '') {
            $query->where('action', $action);
        }

        $logs = $query->latest('created_at')->paginate(25)->withQueryString()->through(static fn (AuditLog $log): array => [
            'id' => $log->id,
            'action' => $log->action,
            'actor_name' => $log->user->name ?? 'Sistem',
            'actor_email' => $log->user?->email,
            'auditable_type' => $log->auditable_type ? class_basename($log->auditable_type) : null,
            'auditable_id' => $log->auditable_id,
            'details' => $log->details,
            'ip_address' => $log->ip_address,
            'created_at' => $log->created_at?->translatedFormat('d M Y, H:i:s'),
        ]);

        $actions = AuditLog::query()->distinct()->orderBy('action')->pluck('action')->values();

        return Inertia::render('admin/audit-logs/index', [
            'logs' => $logs,
            'actions' => $actions,
            'filters' => [
                'q' => $q,
                'action' => $action,
            ],
        ]);
    }
}
