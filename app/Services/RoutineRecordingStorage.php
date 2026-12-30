<?php

namespace App\Services;

use App\Enums\RecordingType;
use App\Models\RoutineSession;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use InvalidArgumentException;
use RuntimeException;

class RoutineRecordingStorage
{
    /** @var list<string> */
    private const ALLOWED_EXTENSIONS = ['mp4', 'webm'];

    /** @var list<string> */
    private const REJECTED_MIME_PREFIXES = [
        'text/x-php',
        'application/x-php',
        'application/x-httpd-php',
        'text/html',
        'application/javascript',
        'application/x-executable',
        'application/x-msdownload',
    ];

    public function maxBytes(): int
    {
        return (int) config('k3hub.uploads.video_max_kb', 409600) * 1024;
    }

    public function validateUploadId(string $uploadId): string
    {
        if (preg_match('/^[a-zA-Z0-9_-]{8,64}$/', $uploadId) !== 1) {
            throw new InvalidArgumentException('ID unggahan tidak valid.');
        }

        return $uploadId;
    }

    public function storeChunk(string $uploadId, int $chunkIndex, UploadedFile $chunk): void
    {
        $safeId = $this->validateUploadId($uploadId);

        if ($chunkIndex < 0) {
            throw new InvalidArgumentException('Indeks potongan tidak valid.');
        }

        Storage::disk('local')->putFileAs(
            "recordings/chunks/{$safeId}",
            $chunk,
            "{$chunkIndex}.part",
        );
    }

    /**
     * @return array{path: string, name: string, mime: string, size: int}
     */
    public function assembleChunks(
        string $uploadId,
        int $totalChunks,
        string $originalName,
        string $reportedMime = '',
    ): array {
        $safeId = $this->validateUploadId($uploadId);
        $chunkDir = "recordings/chunks/{$safeId}";

        $extension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
        if (! in_array($extension, self::ALLOWED_EXTENSIONS, true)) {
            $this->abortUpload($safeId);

            throw ValidationException::withMessages([
                'video' => 'Format video harus MP4 atau WebM agar hemat ruang penyimpanan.',
            ]);
        }

        if ($totalChunks < 1 || $totalChunks > 500) {
            $this->abortUpload($safeId);

            throw ValidationException::withMessages([
                'video' => 'Jumlah potongan unggahan tidak valid.',
            ]);
        }

        $disk = Storage::disk('local');
        $maxBytes = $this->maxBytes();
        $totalSize = 0;

        try {
            for ($i = 0; $i < $totalChunks; $i++) {
                $chunkPath = "{$chunkDir}/{$i}.part";
                if (! $disk->exists($chunkPath)) {
                    throw ValidationException::withMessages([
                        'video' => "Potongan video ke-{$i} tidak ditemukan. Silakan unggah ulang.",
                    ]);
                }

                $totalSize += $disk->size($chunkPath);
                if ($totalSize > $maxBytes) {
                    $maxMb = (int) round($maxBytes / (1024 * 1024));

                    throw ValidationException::withMessages([
                        'video' => "Ukuran file video melebihi batas maksimal {$maxMb} MB.",
                    ]);
                }
            }

            if ($totalSize === 0) {
                throw ValidationException::withMessages([
                    'video' => 'File video tidak boleh kosong.',
                ]);
            }

            $relativeDir = 'recordings/'.now()->format('Y/m');
            $filename = Str::uuid()->toString().'.'.$extension;
            $targetPath = "{$relativeDir}/{$filename}";

            $disk->makeDirectory($relativeDir);
            $absoluteTarget = $disk->path($targetPath);

            $outputHandle = fopen($absoluteTarget, 'wb');
            if ($outputHandle === false) {
                throw new RuntimeException('Gagal membuka berkas tujuan untuk rekaman video.');
            }

            try {
                for ($i = 0; $i < $totalChunks; $i++) {
                    $chunkAbsolute = $disk->path("{$chunkDir}/{$i}.part");
                    $inputHandle = fopen($chunkAbsolute, 'rb');
                    if ($inputHandle === false) {
                        throw new RuntimeException("Gagal membaca potongan ke-{$i}.");
                    }

                    try {
                        stream_copy_to_stream($inputHandle, $outputHandle);
                    } finally {
                        fclose($inputHandle);
                    }
                }
            } finally {
                fclose($outputHandle);
            }

            $detectedMime = $this->detectMime($absoluteTarget);
            foreach (self::REJECTED_MIME_PREFIXES as $blocked) {
                if (str_starts_with($detectedMime, $blocked)) {
                    $this->deleteFile($targetPath);

                    throw ValidationException::withMessages([
                        'video' => 'Berkas yang diunggah tidak terdeteksi sebagai file video yang aman.',
                    ]);
                }
            }

            $canonicalMime = match (true) {
                in_array($detectedMime, ['video/mp4', 'video/webm'], true) => $detectedMime,
                in_array($reportedMime, ['video/mp4', 'video/webm'], true) => $reportedMime,
                $extension === 'webm' => 'video/webm',
                default => 'video/mp4',
            };

            $cleanName = Str::limit(
                preg_replace('/[^A-Za-z0-9._ -]/', '_', basename($originalName)) ?: "rekaman.{$extension}",
                180,
                '',
            );

            return [
                'path' => $targetPath,
                'name' => $cleanName,
                'mime' => $canonicalMime,
                'size' => $totalSize,
            ];
        } finally {
            $disk->deleteDirectory($chunkDir);
        }
    }

    public function abortUpload(string $uploadId): void
    {
        $safeId = $this->validateUploadId($uploadId);
        Storage::disk('local')->deleteDirectory("recordings/chunks/{$safeId}");
    }

    public function deleteFile(?string $path): void
    {
        if ($path === null || $path === '') {
            return;
        }

        if (! str_starts_with($path, 'recordings/') || str_contains($path, '..')) {
            return;
        }

        $disk = Storage::disk('local');
        if ($disk->exists($path)) {
            $disk->delete($path);
        }
    }

    public function cleanupStaleChunks(int $olderThanHours = 24): int
    {
        $disk = Storage::disk('local');
        $baseDir = 'recordings/chunks';

        if (! $disk->exists($baseDir)) {
            return 0;
        }

        $cutoff = now()->subHours($olderThanHours)->getTimestamp();
        $removed = 0;

        foreach ($disk->directories($baseDir) as $dir) {
            $latestActivity = 0;
            foreach ($disk->files($dir) as $file) {
                $mtime = $disk->lastModified($file);
                if ($mtime > $latestActivity) {
                    $latestActivity = $mtime;
                }
            }

            if ($latestActivity === 0) {
                $absoluteDir = $disk->path($dir);
                $dirMtime = is_dir($absoluteDir) ? filemtime($absoluteDir) : false;
                $latestActivity = $dirMtime !== false ? $dirMtime : 0;
            }

            if ($latestActivity <= $cutoff) {
                $disk->deleteDirectory($dir);
                $removed++;
            }
        }

        return $removed;
    }

    /**
     * @return array{bytes: int, formatted: string, file_count: int, youtube_count: int}
     */
    public function storageUsageSummary(): array
    {
        $fileQuery = RoutineSession::query()
            ->where('recording_type', RecordingType::File->value)
            ->whereNotNull('recording_file_path');

        $bytes = (int) (clone $fileQuery)->sum('recording_file_size');
        $fileCount = (int) (clone $fileQuery)->count();
        $youtubeCount = (int) RoutineSession::query()
            ->where('recording_type', RecordingType::Youtube->value)
            ->count();

        return [
            'bytes' => $bytes,
            'formatted' => $this->formatBytes($bytes),
            'file_count' => $fileCount,
            'youtube_count' => $youtubeCount,
        ];
    }

    public function formatBytes(int $bytes): string
    {
        if ($bytes <= 0) {
            return '0 MB';
        }

        if ($bytes < 1024 * 1024) {
            return number_format($bytes / 1024, 0).' KB';
        }

        if ($bytes < 1024 * 1024 * 1024) {
            return number_format($bytes / (1024 * 1024), 1).' MB';
        }

        return number_format($bytes / (1024 * 1024 * 1024), 2).' GB';
    }

    private function detectMime(string $absolutePath): string
    {
        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $detected = $finfo->file($absolutePath);

        return is_string($detected) ? strtolower($detected) : 'application/octet-stream';
    }
}
