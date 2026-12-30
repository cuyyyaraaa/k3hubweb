<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use SplFileInfo;
use Throwable;

class UploadLocalStorage extends Command
{
    protected $signature = 'k3hub:upload-storage';

    protected $description = 'Unggah dokumen dan sampul dari folder storage/ lokal ke Supabase Storage';

    /**
     * Folder lokal => disk tujuan.
     */
    private const FOLDERS = [
        'app/private/documents' => 'local',
        'app/public/covers' => 'public',
    ];

    public function handle(): int
    {
        if (config('filesystems.disks.local.driver') !== 's3') {
            $this->error('Atur K3HUB_STORAGE=supabase dan kunci Supabase di .env terlebih dahulu.');

            return self::FAILURE;
        }

        $uploaded = 0;
        $skipped = 0;
        $failed = 0;

        foreach (self::FOLDERS as $folder => $diskName) {
            $localPath = storage_path($folder);
            if (! is_dir($localPath)) {
                continue;
            }

            foreach (File::allFiles($localPath) as $file) {
                match ($this->upload($file, $diskName, basename($folder))) {
                    true => $uploaded++,
                    false => $failed++,
                    null => $skipped++,
                };
            }
        }

        $this->info("Selesai: {$uploaded} diunggah, {$skipped} sudah ada, {$failed} gagal.");

        return $failed === 0 ? self::SUCCESS : self::FAILURE;
    }

    /**
     * @return bool|null true jika diunggah, null jika sudah ada, false jika gagal
     */
    private function upload(SplFileInfo $file, string $diskName, string $prefix): ?bool
    {
        $disk = Storage::disk($diskName);
        $relative = str_replace('\\', '/', substr($file->getPathname(), strlen(storage_path('app')) + 1));
        $target = $prefix.'/'.substr($relative, strpos($relative, $prefix.'/') + strlen($prefix) + 1);

        try {
            if ($disk->exists($target)) {
                return null;
            }

            $stream = fopen($file->getPathname(), 'rb');
            if ($stream === false) {
                $this->warn("Tidak bisa dibaca: {$target}");

                return false;
            }

            $disk->put($target, $stream);
            if (is_resource($stream)) {
                fclose($stream);
            }

            $this->line("Diunggah: {$target}");

            return true;
        } catch (Throwable $exception) {
            $this->warn("Gagal: {$target} ({$exception->getMessage()})");

            return false;
        }
    }
}
