<?php

namespace App\Services;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Models\Article;
use App\Models\Category;
use App\Models\EducationMaterial;
use App\Models\RoutineSession;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Throwable;

class RoutineSessionSyncService
{
    public function __construct(
        private RoutineRecordingStorage $recordingStorage,
    ) {}

    public function syncAgendaArticle(RoutineSession $session, User $actor): Article
    {
        $session->loadMissing('program');

        $label = $session->displayLabel();
        $articleTitle = Str::startsWith(Str::lower($session->title), Str::lower("{$label}:"))
            ? $session->title
            : "{$label}: {$session->title}";

        $timeRange = trim(implode(' – ', array_filter([$session->start_time, $session->end_time])));

        $detailItems = array_filter([
            '<strong>Program:</strong> '.e($session->program->name ?? 'Acara Rutin'),
            $session->edition_number !== null ? '<strong>Edisi:</strong> #'.$session->edition_number : null,
            '<strong>Tanggal:</strong> '.e($session->session_date->translatedFormat('l, d F Y')),
            $timeRange !== '' ? '<strong>Waktu:</strong> '.e("{$timeRange} WIB") : null,
            $session->speaker_name ? '<strong>Narasumber:</strong> '.e($session->speaker_name.($session->speaker_title ? " ({$session->speaker_title})" : '')) : null,
            $session->location ? '<strong>Lokasi / Media:</strong> '.e($session->location) : null,
            $session->meeting_url ? '<strong>Tautan Pertemuan:</strong> <a href="'.e($session->meeting_url).'" target="_blank" rel="noopener noreferrer">'.e($session->meeting_url).'</a>' : null,
        ]);

        $fallbackIntro = "Kegiatan rutin edukasi {$label} yang diselenggarakan oleh Direktorat Bina Pengujian K3.";
        $plainIntro = RichTextSanitizer::toPlainText($session->summary) ?: $fallbackIntro;
        $sanitizedSummary = RichTextSanitizer::sanitize($session->summary);

        if ($sanitizedSummary === null) {
            $introHtml = '<p>'.e($fallbackIntro).'</p>';
        } elseif (strip_tags($sanitizedSummary) === $sanitizedSummary) {
            $introHtml = '<p>'.nl2br(e($sanitizedSummary), false).'</p>';
        } else {
            $introHtml = $sanitizedSummary;
        }

        $detailListHtml = '<ul>'.implode('', array_map(static fn (string $li): string => "<li>{$li}</li>", $detailItems)).'</ul>';
        $content = $introHtml.'<p><strong>Detail Pelaksanaan:</strong></p>'.$detailListHtml;

        $article = $session->article;
        $publishedAt = $session->status === ContentStatus::Published
            ? ($article->published_at ?? $session->published_at ?? now())
            : $article?->published_at;

        if ($article instanceof Article) {
            $article->update([
                'category_id' => $session->category_id,
                'title' => $articleTitle,
                'type' => ArticleType::Agenda,
                'excerpt' => Str::limit($plainIntro, 280),
                'content' => $content,
                'cover_image' => $session->cover_image,
                'event_date' => $session->session_date,
                'location' => $session->location,
                'status' => $session->status,
                'published_at' => $publishedAt,
            ]);

            return $article;
        }

        $article = Article::query()->create([
            'category_id' => $session->category_id,
            'created_by' => $actor->id,
            'title' => $articleTitle,
            'type' => ArticleType::Agenda,
            'excerpt' => Str::limit($plainIntro, 280),
            'content' => $content,
            'cover_image' => $session->cover_image,
            'event_date' => $session->session_date,
            'location' => $session->location,
            'slug' => $this->generateUniqueArticleSlug($articleTitle),
            'status' => $session->status,
            'published_at' => $publishedAt,
        ]);

        $session->update(['article_id' => $article->id]);

        return $article;
    }

    public function syncSessionFromArticle(Article $article): ?RoutineSession
    {
        $session = $article->routineSession()->with('program')->first();
        if (! $session instanceof RoutineSession) {
            return null;
        }

        $cleanTitle = $this->stripProgramPrefix($article->title, $session);

        $session->update([
            'category_id' => $article->category_id,
            'title' => $cleanTitle,
            'summary' => $article->excerpt ?: $session->summary,
            'cover_image' => $article->cover_image,
            'session_date' => $article->event_date ?? $session->session_date,
            'location' => $article->location,
            'status' => $article->status === ContentStatus::Published ? ContentStatus::Published : ContentStatus::Draft,
            'published_at' => $article->published_at,
        ]);

        return $session;
    }

    public function cleanupBeforeArticleDelete(Article $article): void
    {
        $session = $article->routineSession;
        if (! $session instanceof RoutineSession) {
            return;
        }

        $recordingPath = $session->recording_file_path;
        $coverPath = $session->cover_image;

        $session->educationMaterials()->detach();
        $session->delete();

        DB::afterCommit(function () use ($recordingPath, $coverPath): void {
            $this->recordingStorage->deleteFile($recordingPath);

            if ($coverPath !== null) {
                Storage::disk('public')->delete($coverPath);
            }
        });
    }

    /**
     * @param  list<UploadedFile>  $files
     * @param  array<int, string|null>  $titles
     * @return list<EducationMaterial>
     */
    public function attachUploadedPresentations(
        RoutineSession $session,
        array $files,
        array $titles,
        bool $isInternalOnly,
        User $actor,
    ): array {
        if ($files === []) {
            return [];
        }

        $session->loadMissing('program');
        $fallbackCategoryId = $session->category_id ?? (int) Category::query()->orderBy('id')->value('id');
        $label = $session->displayLabel();
        $created = [];
        $storedPaths = [];

        try {
            foreach ($files as $index => $file) {
                $storedPath = $file->store('documents', 'local');
                if (! is_string($storedPath)) {
                    continue;
                }

                $storedPaths[] = $storedPath;

                $customTitle = trim((string) ($titles[$index] ?? ''));
                $baseName = trim((string) pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
                $docTitle = $customTitle !== ''
                    ? $customTitle
                    : (count($files) === 1
                        ? "Materi {$label}: {$session->title}"
                        : "Materi {$label}: {$baseName}");

                $docNumber = $session->edition_number !== null
                    ? Str::upper(Str::slug($session->program->slug ?? 'RADAR'))."-{$session->edition_number}/".$session->session_date->format('Y')
                    : null;

                $material = EducationMaterial::query()->create([
                    'category_id' => $fallbackCategoryId,
                    'created_by' => $actor->id,
                    'title' => Str::limit($docTitle, 255, ''),
                    'document_number' => $docNumber,
                    'year' => (int) $session->session_date->format('Y'),
                    'legal_status' => DocumentLegalStatus::Berlaku,
                    'abstract' => $session->summary ?: "Materi presentasi kegiatan rutin {$label} tanggal ".$session->session_date->translatedFormat('d F Y').'.',
                    'file_path' => $storedPath,
                    'file_size' => $file->getSize() ?: null,
                    'is_internal_only' => $isInternalOnly,
                    'slug' => $this->generateUniqueDocumentSlug($docTitle),
                    'status' => $session->status,
                    'published_at' => $session->status === ContentStatus::Published ? ($session->published_at ?? now()) : null,
                ]);

                $session->educationMaterials()->attach($material->id, ['created_at' => now()]);
                $created[] = $material;
            }
        } catch (Throwable $exception) {
            foreach ($storedPaths as $storedPath) {
                Storage::disk('local')->delete($storedPath);
            }

            throw $exception;
        }

        return $created;
    }

    public function cleanupBeforeSessionDelete(RoutineSession $session, bool $deleteLinkedDocuments = false): void
    {
        $recordingPath = $session->recording_file_path;
        $coverPaths = [];
        $materialPaths = [];

        if ($session->cover_image !== null) {
            $coverPaths[] = $session->cover_image;
        }

        $article = $session->article;
        if ($article instanceof Article) {
            if ($article->cover_image !== null) {
                $coverPaths[] = $article->cover_image;
            }

            $session->update(['article_id' => null]);
            $article->tags()->detach();
            $article->delete();
        }

        $materials = $session->educationMaterials()->get();
        $session->educationMaterials()->detach();

        if ($deleteLinkedDocuments) {
            foreach ($materials as $material) {
                if ($material->routineSessions()->count() === 0) {
                    if ($material->file_path !== null) {
                        $materialPaths[] = $material->file_path;
                    }
                    $material->tags()->detach();
                    $material->favorites()->delete();
                    $material->delete();
                }
            }
        }

        $uniqueCoverPaths = array_values(array_unique($coverPaths));
        $uniqueMaterialPaths = array_values(array_unique($materialPaths));

        DB::afterCommit(function () use ($recordingPath, $uniqueCoverPaths, $uniqueMaterialPaths): void {
            $this->recordingStorage->deleteFile($recordingPath);

            foreach ($uniqueCoverPaths as $coverPath) {
                Storage::disk('public')->delete($coverPath);
            }

            foreach ($uniqueMaterialPaths as $materialPath) {
                Storage::disk('local')->delete($materialPath);
            }
        });
    }

    private function stripProgramPrefix(string $articleTitle, RoutineSession $session): string
    {
        $candidates = array_filter([
            $session->displayLabel().':',
            ($session->program->name ?? '').':',
        ], static fn (string $prefix): bool => $prefix !== ':');

        foreach ($candidates as $prefix) {
            if (Str::startsWith(Str::lower($articleTitle), Str::lower($prefix))) {
                $stripped = trim(Str::substr($articleTitle, Str::length($prefix)));
                if ($stripped !== '') {
                    return $stripped;
                }
            }
        }

        return $articleTitle;
    }

    private function generateUniqueArticleSlug(string $title): string
    {
        $base = Str::slug($title) ?: 'agenda-rutin';
        $slug = $base;
        $counter = 2;

        while (Article::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    private function generateUniqueDocumentSlug(string $title): string
    {
        $base = Str::slug($title) ?: 'materi-edukasi';
        $slug = $base;
        $counter = 2;

        while (EducationMaterial::query()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
