<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ContactMessageStatus;
use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $q = trim((string) $request->string('q'));
        $status = trim((string) $request->string('status'));
        $topic = trim((string) $request->string('topic'));

        $query = ContactMessage::query()
            ->with('handler:id,name')
            ->latest();

        if ($q !== '') {
            $query->where(function (Builder $builder) use ($q): void {
                $builder->whereLike('name', "%{$q}%")
                    ->orWhereLike('email', "%{$q}%")
                    ->orWhereLike('subject', "%{$q}%")
                    ->orWhereLike('organization', "%{$q}%");
            });
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($topic !== '') {
            $query->where('topic', $topic);
        }

        $messages = $query
            ->paginate(15)
            ->withQueryString()
            ->through(static fn (ContactMessage $msg): array => [
                'id' => $msg->id,
                'reference' => 'K3H-'.str_pad((string) $msg->id, 5, '0', STR_PAD_LEFT),
                'name' => $msg->name,
                'email' => $msg->email,
                'phone' => $msg->phone,
                'organization' => $msg->organization,
                'topic' => $msg->topic,
                'subject' => $msg->subject,
                'message' => $msg->message,
                'status' => $msg->status->value,
                'status_label' => $msg->status->label(),
                'admin_notes' => $msg->admin_notes,
                'handler_name' => $msg->handler?->name,
                'handled_at' => $msg->handled_at?->translatedFormat('d M Y, H:i'),
                'ip_address' => $msg->ip_address,
                'created_at' => $msg->created_at?->translatedFormat('d M Y, H:i'),
            ]);

        $counts = [
            'all' => ContactMessage::query()->count(),
            'new' => ContactMessage::query()->where('status', ContactMessageStatus::New->value)->count(),
            'in_progress' => ContactMessage::query()->where('status', ContactMessageStatus::InProgress->value)->count(),
            'resolved' => ContactMessage::query()->where('status', ContactMessageStatus::Resolved->value)->count(),
        ];

        $configured = config('k3hub.contact_topics', []);
        /** @var list<string> $configuredTopics */
        $configuredTopics = is_array($configured) ? array_values(array_filter($configured, 'is_string')) : [];
        /** @var list<string> $existingTopics */
        $existingTopics = ContactMessage::query()
            ->distinct()
            ->pluck('topic')
            ->filter(static fn (mixed $val): bool => is_string($val))
            ->values()
            ->all();
        $topicOptions = array_values(array_unique(array_filter(
            array_merge($configuredTopics, $existingTopics),
            static fn (string $val): bool => trim($val) !== '',
        )));

        return Inertia::render('admin/contact-messages/index', [
            'messages' => $messages,
            'counts' => $counts,
            'statusOptions' => ContactMessageStatus::options(),
            'topicOptions' => $topicOptions,
            'filters' => [
                'q' => $q,
                'status' => $status,
                'topic' => $topic,
            ],
        ]);
    }

    public function update(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        /** @var array{status: string, admin_notes?: string|null} $validated */
        $validated = $request->validate([
            'status' => ['required', Rule::enum(ContactMessageStatus::class)],
            'admin_notes' => ['nullable', 'string', 'max:3000'],
        ]);

        /** @var User $admin */
        $admin = $request->user();

        $contactMessage->update([
            'status' => $validated['status'],
            'admin_notes' => isset($validated['admin_notes']) && trim($validated['admin_notes']) !== '' ? trim($validated['admin_notes']) : null,
            'handled_by' => $admin->id,
            'handled_at' => now(),
        ]);

        AuditLog::record('contact_message.updated', $contactMessage, [
            'status' => $validated['status'],
            'subject' => $contactMessage->subject,
        ], $admin);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Status pesan kontak berhasil diperbarui.']);

        return back();
    }

    public function destroy(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        /** @var User $admin */
        $admin = $request->user();

        AuditLog::record('contact_message.deleted', $contactMessage, [
            'subject' => $contactMessage->subject,
            'email' => $contactMessage->email,
        ], $admin);

        $contactMessage->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Pesan kontak berhasil dihapus.']);

        return back();
    }
}
