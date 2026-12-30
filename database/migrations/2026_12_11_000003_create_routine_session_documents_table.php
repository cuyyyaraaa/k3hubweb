<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routine_session_documents', function (Blueprint $table) {
            $table->foreignId('routine_session_id')->constrained('routine_sessions')->cascadeOnDelete();
            $table->foreignId('document_id')->constrained('documents')->cascadeOnDelete();
            $table->timestamp('created_at')->nullable();

            $table->primary(['routine_session_id', 'document_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_session_documents');
    }
};
