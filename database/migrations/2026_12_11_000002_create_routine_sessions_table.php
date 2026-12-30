<?php

use App\Enums\ContentStatus;
use App\Enums\RecordingType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routine_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('routine_program_id')->constrained('routine_programs')->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->foreignId('article_id')->nullable()->constrained('articles')->nullOnDelete();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->unsignedInteger('edition_number')->nullable();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('speaker_name')->nullable();
            $table->string('speaker_title')->nullable();
            $table->text('summary')->nullable();
            $table->date('session_date')->index();
            $table->string('start_time', 10)->nullable();
            $table->string('end_time', 10)->nullable();
            $table->string('location')->nullable();
            $table->string('meeting_url', 500)->nullable();
            $table->string('recording_type', 20)->default(RecordingType::None->value)->index();
            $table->string('recording_youtube_url', 500)->nullable();
            $table->string('recording_file_path')->nullable();
            $table->string('recording_file_name')->nullable();
            $table->string('recording_file_mime', 100)->nullable();
            $table->unsignedBigInteger('recording_file_size')->nullable();
            $table->string('status', 20)->default(ContentStatus::Draft->value)->index();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_sessions');
    }
};
