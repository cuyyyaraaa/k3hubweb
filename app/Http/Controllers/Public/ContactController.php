<?php

namespace App\Http\Controllers\Public;

use App\Enums\ContactMessageStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreContactMessageRequest;
use App\Models\AuditLog;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\HelpGuide;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('hubungi-kami', [
            'topics' => config('k3hub.contact_topics', []),
            'faqCount' => Faq::query()->published()->count(),
            'helpGuideCount' => HelpGuide::query()->published()->count(),
            'contactReceipt' => $request->session()->get('contact_receipt'),
        ]);
    }

    public function store(StoreContactMessageRequest $request): RedirectResponse
    {
        /** @var array{name: string, email: string, phone?: string|null, organization?: string|null, topic: string, subject: string, message: string} $validated */
        $validated = $request->validated();

        $contactMessage = ContactMessage::query()->create([
            'name' => trim($validated['name']),
            'email' => trim($validated['email']),
            'phone' => isset($validated['phone']) && trim($validated['phone']) !== '' ? trim($validated['phone']) : null,
            'organization' => isset($validated['organization']) && trim($validated['organization']) !== '' ? trim($validated['organization']) : null,
            'topic' => trim($validated['topic']),
            'subject' => trim($validated['subject']),
            'message' => trim($validated['message']),
            'status' => ContactMessageStatus::New,
            'ip_address' => $request->ip(),
        ]);

        AuditLog::record(
            action: 'contact_message.submitted',
            auditable: $contactMessage,
            details: [
                'topic' => $contactMessage->topic,
                'subject' => $contactMessage->subject,
            ],
        );

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Pesan Anda berhasil dikirim ke Kementerian Ketenagakerjaan.',
        ]);

        return back()->with('contact_receipt', [
            'reference' => 'K3H-'.str_pad((string) $contactMessage->id, 5, '0', STR_PAD_LEFT),
            'subject' => $contactMessage->subject,
            'topic' => $contactMessage->topic,
        ]);
    }
}
