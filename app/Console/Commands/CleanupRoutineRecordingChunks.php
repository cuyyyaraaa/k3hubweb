<?php

namespace App\Console\Commands;

use App\Services\RoutineRecordingStorage;
use Illuminate\Console\Command;

class CleanupRoutineRecordingChunks extends Command
{
    protected $signature = 'k3hub:cleanup-recording-chunks {--hours=24 : Hapus folder potongan unggahan lebih tua dari sekian jam}';

    protected $description = 'Membersihkan folder sementara unggahan video acara rutin yang terbengkalai.';

    public function handle(RoutineRecordingStorage $storage): int
    {
        $hours = max(1, (int) $this->option('hours'));
        $removed = $storage->cleanupStaleChunks($hours);

        $this->info("Membersihkan {$removed} folder sementara unggahan video (> {$hours} jam).");

        return self::SUCCESS;
    }
}
