<?php

namespace Tests\Feature\K3Hub;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use App\Enums\RoutineRecurrence;
use App\Models\Article;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\RoutineProgram;
use App\Models\RoutineSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use RuntimeException;
use Tests\TestCase;

class RoutineEventsTest extends TestCase
{
    use RefreshDatabase;

    public function test_member_gatekeeper_and_admin_authorization_for_routine_events(): void
    {
        $program = RoutineProgram::factory()->create();
        $session = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'status' => ContentStatus::Published,
        ]);

        // Guest redirected to login
        $this->get(route('member.routine-events.index'))->assertRedirect(route('login'));
        $this->get(route('member.routine-events.show', $session->slug))->assertRedirect(route('login'));

        // Pending user redirected to account status
        $pending = User::factory()->pending()->create();
        $this->actingAs($pending)
            ->get(route('member.routine-events.index'))
            ->assertRedirect(route('account.status'));

        // Approved member can view member routine events, but cannot access admin routes
        $member = User::factory()->create();
        $this->actingAs($member)
            ->get(route('member.routine-events.index'))
            ->assertOk();
        $this->actingAs($member)
            ->get(route('member.routine-events.show', $session->slug))
            ->assertOk();
        $this->actingAs($member)
            ->get(route('admin.routine-events.index'))
            ->assertForbidden();
    }

    public function test_admin_can_create_session_with_pdf_sync_to_dokumen_edukasi_and_agenda(): void
    {
        Storage::fake('local');
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create(['name' => 'Bidang Ergonomi', 'slug' => 'ergonomi']);
        $program = RoutineProgram::factory()->create(['name' => 'Sharing Session RADAR']);

        $pdf = UploadedFile::fake()->create('materi-radar-85.pdf', 512, 'application/pdf');
        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', true);
        $poster = UploadedFile::fake()->createWithContent('poster-radar-85.png', $pngBytes ?: '');

        $this->actingAs($admin)
            ->post(route('admin.routine-events.store'), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'edition_number' => 85,
                'title' => 'Pengukuran Postur Kerja di Industri Manufaktur',
                'speaker_name' => 'Dr. Andi Wijaya',
                'speaker_title' => 'Penguji K3 Ahli Madya',
                'summary' => 'Pembahasan metode RULA dan REBA untuk evaluasi beban kerja.',
                'cover_image' => $poster,
                'session_date' => now()->addDays(5)->toDateString(),
                'start_time' => '08:30',
                'end_time' => '10:30',
                'location' => 'Zoom Meeting',
                'meeting_url' => 'https://us06web.zoom.us/j/86290429199',
                'recording_type' => RecordingType::Youtube->value,
                'recording_youtube_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'status' => ContentStatus::Published->value,
                'presentation_files' => [$pdf],
                'presentation_titles' => ['Slide Materi RADAR #85'],
                'presentation_is_internal_only' => false,
            ])
            ->assertRedirect(route('admin.routine-events.index'));

        $session = RoutineSession::query()->where('edition_number', 85)->firstOrFail();
        $this->assertSame('https://www.youtube.com/embed/dQw4w9WgXcQ', $session->youtubeEmbedUrl());
        $this->assertNotNull($session->cover_image);
        Storage::disk('public')->assertExists($session->cover_image);

        // Linked Agenda Article created automatically (with synced cover_image)
        $this->assertNotNull($session->article_id);
        $article = Article::query()->findOrFail($session->article_id);
        $this->assertSame(ArticleType::Agenda, $article->type);
        $this->assertSame(ContentStatus::Published, $article->status);
        $this->assertSame($session->cover_image, $article->cover_image);

        // Linked EducationMaterial (public) created automatically
        $doc = $session->educationMaterials()->firstOrFail();
        $this->assertFalse($doc->is_internal_only);
        $this->assertSame('Slide Materi RADAR #85', $doc->title);
        $this->assertNotNull($doc->file_path);
        Storage::disk('local')->assertExists($doc->file_path);

        // Visible in public 3.3 Edukasi K3 & Artikel Agenda, NOT in Regulasi K3
        $this->get(route('edukasi.index'))
            ->assertOk()
            ->assertSee($session->title);

        $this->get(route('edukasi.session.show', $session->slug))
            ->assertOk()
            ->assertSee('Slide Materi RADAR #85')
            ->assertSee(route('edukasi.material.berkas', $doc->slug), false);

        $this->get(route('regulasi.index'))
            ->assertOk()
            ->assertDontSee('Slide Materi RADAR #85');

        $this->get(route('artikel.index', ['type' => ArticleType::Agenda->value]))
            ->assertOk()
            ->assertSee($article->title);
    }

    public function test_chunked_video_upload_range_streaming_and_cleanup_on_youtube_switch(): void
    {
        Storage::fake('local');

        $admin = User::factory()->admin()->create();
        $member = User::factory()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create();

        // Reject unsupported video format
        $badChunk = UploadedFile::fake()->createWithContent('0.part', 'dummy');
        $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-chunk'), [
                'upload_id' => 'upload_bad_ext_123',
                'chunk_index' => 0,
                'total_chunks' => 1,
                'chunk' => $badChunk,
            ])
            ->assertOk();

        $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-complete'), [
                'upload_id' => 'upload_bad_ext_123',
                'total_chunks' => 1,
                'original_name' => 'recording.avi',
                'mime_type' => 'video/x-msvideo',
            ])
            ->assertUnprocessable();

        // Valid 2-chunk MP4 upload
        $uploadId = 'upload_mp4_valid_01';
        $chunk0 = UploadedFile::fake()->createWithContent('0.part', '0123456789');
        $chunk1 = UploadedFile::fake()->createWithContent('1.part', 'ABCDEFGHIJ');

        $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-chunk'), [
                'upload_id' => $uploadId,
                'chunk_index' => 0,
                'total_chunks' => 2,
                'chunk' => $chunk0,
            ])
            ->assertOk();

        $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-chunk'), [
                'upload_id' => $uploadId,
                'chunk_index' => 1,
                'total_chunks' => 2,
                'chunk' => $chunk1,
            ])
            ->assertOk();

        $completeRes = $this->actingAs($admin)
            ->postJson(route('admin.routine-events.upload-complete'), [
                'upload_id' => $uploadId,
                'total_chunks' => 2,
                'original_name' => 'radar-rekaman.mp4',
                'mime_type' => 'video/mp4',
            ])
            ->assertOk()
            ->json();

        $videoPath = (string) $completeRes['path'];
        $this->assertStringStartsWith('recordings/', $videoPath);
        Storage::disk('local')->assertExists($videoPath);
        $this->assertSame(20, $completeRes['size']);

        // Store session with uploaded file
        $this->actingAs($admin)
            ->post(route('admin.routine-events.store'), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'title' => 'Sesi Dengan Rekaman File',
                'session_date' => now()->toDateString(),
                'recording_type' => RecordingType::File->value,
                'uploaded_recording_path' => $videoPath,
                'uploaded_recording_name' => 'radar-rekaman.mp4',
                'uploaded_recording_mime' => 'video/mp4',
                'uploaded_recording_size' => 20,
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.routine-events.index'));

        $session = RoutineSession::query()->where('title', 'Sesi Dengan Rekaman File')->firstOrFail();

        // Member can stream with HTTP 206 Partial Content Range header
        $rangeResponse = $this->actingAs($member)
            ->withHeaders(['Range' => 'bytes=5-14'])
            ->get(route('member.routine-events.recording', $session->slug));

        $rangeResponse->assertStatus(206);
        $rangeResponse->assertHeader('Content-Range', 'bytes 5-14/20');
        $rangeResponse->assertHeader('Accept-Ranges', 'bytes');
        $this->assertSame('56789ABCDE', $rangeResponse->streamedContent());

        // Switching recording from File to YouTube deletes old local file automatically
        $this->actingAs($admin)
            ->put(route('admin.routine-events.update', $session), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'title' => 'Sesi Dengan Rekaman File',
                'session_date' => now()->toDateString(),
                'recording_type' => RecordingType::Youtube->value,
                'recording_youtube_url' => 'https://youtu.be/dQw4w9WgXcQ',
                'status' => ContentStatus::Published->value,
            ])
            ->assertRedirect(route('admin.routine-events.index'));

        Storage::disk('local')->assertMissing($videoPath);
        $this->assertNull($session->fresh()->recording_file_path);
    }

    public function test_admin_can_manage_programs_delete_session_with_cleanup_and_prune_stale_chunks(): void
    {
        Storage::fake('local');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();

        // Create & Update Routine Program
        $this->actingAs($admin)
            ->post(route('admin.routine-programs.store'), [
                'name' => 'Klinik K3 Mingguan',
                'description' => 'Konsultasi teknis K3.',
                'schedule_day' => 'Jumat',
                'schedule_time' => '10:00 WIB',
                'recurrence' => RoutineRecurrence::Weekly->value,
                'is_active' => true,
            ])
            ->assertRedirect();

        $program = RoutineProgram::query()->where('name', 'Klinik K3 Mingguan')->firstOrFail();

        $this->actingAs($admin)
            ->put(route('admin.routine-programs.update', $program), [
                'name' => 'Klinik K3 Direktorat',
                'recurrence' => RoutineRecurrence::Biweekly->value,
                'is_active' => true,
            ])
            ->assertRedirect();

        $this->assertSame('Klinik K3 Direktorat', $program->fresh()->name);

        // Create session with PDF and local video
        $pdfPath = 'documents/test-slide.pdf';
        $videoPath = 'recordings/2026/12/test-video.mp4';
        Storage::disk('local')->put($pdfPath, 'pdf-bytes');
        Storage::disk('local')->put($videoPath, 'mp4-bytes');

        $doc = EducationMaterial::factory()->create([
            'category_id' => $category->id,
            'file_path' => $pdfPath,
        ]);
        $article = Article::factory()->create(['type' => ArticleType::Agenda]);
        $session = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'article_id' => $article->id,
            'recording_type' => RecordingType::File,
            'recording_file_path' => $videoPath,
            'recording_file_size' => 9,
        ]);
        $session->educationMaterials()->attach($doc->id, ['created_at' => now()]);

        // Delete session with delete_documents = true
        $this->actingAs($admin)
            ->delete(route('admin.routine-events.destroy', $session), [
                'delete_documents' => true,
            ])
            ->assertRedirect();

        $this->assertNull(RoutineSession::query()->find($session->id));
        $this->assertNull(Article::query()->find($article->id));
        $this->assertNull(EducationMaterial::query()->find($doc->id));
        Storage::disk('local')->assertMissing($videoPath);
        Storage::disk('local')->assertMissing($pdfPath);

        // Stale chunk cleanup command test
        Storage::disk('local')->put('recordings/chunks/stale_dir/0.part', 'old');
        touch(Storage::disk('local')->path('recordings/chunks/stale_dir/0.part'), now()->subHours(30)->getTimestamp());
        Storage::disk('local')->put('recordings/chunks/fresh_dir/0.part', 'new');

        $this->artisan('k3hub:cleanup-recording-chunks', ['--hours' => 24])
            ->assertSuccessful();

        Storage::disk('local')->assertMissing('recordings/chunks/stale_dir/0.part');
        Storage::disk('local')->assertExists('recordings/chunks/fresh_dir/0.part');

        // Delete program
        $this->actingAs($admin)
            ->delete(route('admin.routine-programs.destroy', $program))
            ->assertRedirect();
        $this->assertNull(RoutineProgram::query()->find($program->id));
    }

    public function test_two_way_sync_and_cascade_delete_from_article_agenda(): void
    {
        Storage::fake('local');
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create(['name' => 'Sharing Session RADAR']);

        $videoPath = 'recordings/2026/12/linked-session.mp4';
        Storage::disk('local')->put($videoPath, 'video-bytes');

        $pdfPath = 'documents/linked-slide.pdf';
        Storage::disk('local')->put($pdfPath, 'pdf-bytes');
        $doc = EducationMaterial::factory()->create([
            'category_id' => $category->id,
            'file_path' => $pdfPath,
        ]);

        // Create routine session (automatically creates Agenda article)
        $this->actingAs($admin)
            ->post(route('admin.routine-events.store'), [
                'routine_program_id' => $program->id,
                'category_id' => $category->id,
                'edition_number' => 90,
                'title' => 'Judul Awal RADAR',
                'summary' => 'Ringkasan awal.',
                'session_date' => '2026-12-20',
                'location' => 'Zoom Meeting',
                'recording_type' => RecordingType::File->value,
                'uploaded_recording_path' => $videoPath,
                'uploaded_recording_name' => 'linked-session.mp4',
                'uploaded_recording_mime' => 'video/mp4',
                'uploaded_recording_size' => 11,
                'status' => ContentStatus::Published->value,
                'attached_document_ids' => [$doc->id],
            ])
            ->assertRedirect(route('admin.routine-events.index'));

        $session = RoutineSession::query()->where('edition_number', 90)->firstOrFail();
        $article = Article::query()->findOrFail($session->article_id);
        $this->assertSame('Sharing Session RADAR #90: Judul Awal RADAR', $article->title);

        // Edit linked Agenda article via Admin ArticleController -> syncs back to RoutineSession
        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', true);
        $newCover = UploadedFile::fake()->createWithContent('new-poster.png', $pngBytes ?: '');

        $this->actingAs($admin)
            ->put(route('admin.articles.update', $article), [
                'title' => 'Sharing Session RADAR #90: Judul Diperbarui Dari Artikel',
                'type' => ArticleType::Agenda->value,
                'category_id' => $category->id,
                'excerpt' => 'Ringkasan diperbarui dari artikel.',
                'content' => 'Konten agenda diperbarui.',
                'event_date' => '2026-12-25',
                'location' => 'Aula Kemnaker RI',
                'status' => ContentStatus::Draft->value,
                'cover_image' => $newCover,
            ])
            ->assertRedirect(route('admin.articles.index'));

        $freshSession = $session->fresh();
        $this->assertNotNull($freshSession);
        $this->assertSame('Judul Diperbarui Dari Artikel', $freshSession->title);
        $this->assertSame('Ringkasan diperbarui dari artikel.', $freshSession->summary);
        $this->assertSame('2026-12-25', $freshSession->session_date->format('Y-m-d'));
        $this->assertSame('Aula Kemnaker RI', $freshSession->location);
        $this->assertSame(ContentStatus::Draft, $freshSession->status);
        $this->assertSame($article->fresh()->cover_image, $freshSession->cover_image);

        // Delete linked Agenda article -> cascades delete to RoutineSession and its local video file, preserving EducationMaterial
        $this->actingAs($admin)
            ->delete(route('admin.articles.destroy', $article))
            ->assertRedirect();

        $this->assertNull(Article::query()->find($article->id));
        $this->assertNull(RoutineSession::query()->find($session->id));
        Storage::disk('local')->assertMissing($videoPath);
        $this->assertNotNull(EducationMaterial::query()->find($doc->id));
    }

    public function test_member_routine_events_excludes_draft_and_missing_file_materials_from_counts_and_detail(): void
    {
        Storage::fake('local');

        $member = User::factory()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create(['is_active' => true]);

        $draftPath = 'documents/draft-slide.pdf';
        Storage::disk('local')->put($draftPath, '%PDF-1.4 draft');

        $draftOnlySession = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Dengan Materi Draft Saja',
            'status' => ContentStatus::Published,
            'session_date' => '2026-12-10',
        ]);
        $draftMaterial = EducationMaterial::factory()->create([
            'category_id' => $category->id,
            'status' => ContentStatus::Draft,
            'file_path' => $draftPath,
        ]);
        $draftOnlySession->educationMaterials()->attach($draftMaterial->id, ['created_at' => now()]);

        $missingFileSession = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Dengan Materi File Hilang',
            'status' => ContentStatus::Published,
            'session_date' => '2026-12-11',
        ]);
        $missingFileMaterial = EducationMaterial::factory()->create([
            'category_id' => $category->id,
            'status' => ContentStatus::Published,
            'file_path' => 'documents/file-yang-tidak-ada.pdf',
        ]);
        $nullFileMaterial = EducationMaterial::factory()->create([
            'category_id' => $category->id,
            'status' => ContentStatus::Published,
            'file_path' => null,
        ]);
        $missingFileSession->educationMaterials()->attach([
            $missingFileMaterial->id => ['created_at' => now()],
            $nullFileMaterial->id => ['created_at' => now()],
        ]);

        $publishedPath = 'documents/published-internal-slide.pdf';
        Storage::disk('local')->put($publishedPath, '%PDF-1.4 valid');

        $publishedMaterialSession = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Dengan Materi Terbit',
            'status' => ContentStatus::Published,
            'session_date' => '2026-12-12',
        ]);
        $publishedInternalMaterial = EducationMaterial::factory()->internal()->create([
            'category_id' => $category->id,
            'status' => ContentStatus::Published,
            'file_path' => $publishedPath,
        ]);
        $publishedMaterialSession->educationMaterials()->attach($publishedInternalMaterial->id, ['created_at' => now()]);

        // Default index: only published materials with an existing file on disk are counted
        $this->actingAs($member)
            ->get(route('member.routine-events.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('member/routine-events/index')
                ->where('sessions.data.0.id', $publishedMaterialSession->id)
                ->where('sessions.data.0.documents_count', 1)
                ->where('sessions.data.1.id', $missingFileSession->id)
                ->where('sessions.data.1.documents_count', 0)
                ->where('sessions.data.2.id', $draftOnlySession->id)
                ->where('sessions.data.2.documents_count', 0)
            );

        // Detail pages also exclude missing/null-file materials so count and detail match
        $this->actingAs($member)
            ->get(route('member.routine-events.show', $missingFileSession->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('member/routine-events/show')
                ->has('session.documents', 0)
            );

        $this->get(route('edukasi.session.show', $missingFileSession->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pembinaan/edukasi-sesi-show')
                ->has('session.materials', 0)
            );

        // Standalone document page reports has_file=false when file_path is missing on disk
        $this->get(route('edukasi.material.show', $missingFileMaterial->slug))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dokumen-k3/show')
                ->where('document.has_file', false)
                ->where('document.can_access_file', false)
            );

        // Filter media=presentation only returns sessions with published materials that have a file_path
        $this->actingAs($member)
            ->get(route('member.routine-events.index', ['media' => 'presentation']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('member/routine-events/index')
                ->where('sessions.data.0.id', $publishedMaterialSession->id)
                ->where('sessions.data.0.documents_count', 1)
            );
    }

    public function test_updating_session_cover_preserves_old_file_and_cleans_new_upload_on_db_failure(): void
    {
        Storage::fake('public');

        $admin = User::factory()->admin()->create();
        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create();

        $oldCoverPath = 'covers/original-poster.png';
        Storage::disk('public')->put($oldCoverPath, 'old-cover-bytes');

        $session = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'cover_image' => $oldCoverPath,
            'status' => ContentStatus::Published,
        ]);

        $pngBytes = base64_decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', true);
        $replacementCover = UploadedFile::fake()->createWithContent('replacement-poster.png', $pngBytes ?: '');

        RoutineSession::updating(static function (): void {
            throw new RuntimeException('Simulated DB update failure');
        });

        try {
            $this->actingAs($admin)
                ->put(route('admin.routine-events.update', $session), [
                    'routine_program_id' => $program->id,
                    'category_id' => $category->id,
                    'title' => 'Judul Gagal Update',
                    'session_date' => now()->toDateString(),
                    'recording_type' => RecordingType::None->value,
                    'status' => ContentStatus::Published->value,
                    'cover_image' => $replacementCover,
                ])
                ->assertStatus(500);
        } finally {
            RoutineSession::flushEventListeners();
        }

        // Old cover must still exist and no orphaned replacement cover should remain
        Storage::disk('public')->assertExists($oldCoverPath);
        $this->assertSame([$oldCoverPath], Storage::disk('public')->files('covers'));
        $this->assertSame($oldCoverPath, $session->fresh()?->cover_image);
    }

    public function test_upcoming_sessions_respect_wib_clock_end_time_and_share_time_context(): void
    {
        $this->travelTo(now()->setDate(2026, 12, 25)->setTime(11, 0, 0));

        $category = Category::factory()->create();
        $program = RoutineProgram::factory()->create(['is_active' => true]);

        // Ended earlier today (08:30 - 10:30 WIB, now is 11:00 WIB) -> NOT upcoming
        RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Pagi Sudah Selesai',
            'session_date' => '2026-12-25',
            'start_time' => '08:30',
            'end_time' => '10:30',
            'status' => ContentStatus::Published,
        ]);

        // Ongoing right now (10:30 - 12:00 WIB, now is 11:00 WIB) -> upcoming/ongoing
        $ongoing = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Siang Sedang Berlangsung',
            'session_date' => '2026-12-25',
            'start_time' => '10:30',
            'end_time' => '12:00',
            'status' => ContentStatus::Published,
        ]);

        // Future session (5 days ahead) -> upcoming ("5 hari lagi")
        $future = RoutineSession::factory()->create([
            'routine_program_id' => $program->id,
            'category_id' => $category->id,
            'title' => 'Sesi Pekan Depan',
            'session_date' => '2026-12-30',
            'start_time' => '08:30',
            'end_time' => '10:30',
            'status' => ContentStatus::Published,
        ]);

        $this->get(route('edukasi.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('pembinaan/edukasi-k3')
                ->has('timeContext.now_label')
                ->has('upcomingSessions', 2)
                ->where('upcomingSessions.0.id', $ongoing->id)
                ->where('upcomingSessions.0.timing_status', 'ongoing')
                ->where('upcomingSessions.0.relative_time_label', 'Sedang berlangsung')
                ->where('upcomingSessions.1.id', $future->id)
                ->where('upcomingSessions.1.timing_status', 'upcoming')
                ->where('upcomingSessions.1.relative_time_label', '5 hari lagi')
            );
    }
}
