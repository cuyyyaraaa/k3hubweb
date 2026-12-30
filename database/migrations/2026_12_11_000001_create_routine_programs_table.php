<?php

use App\Enums\RoutineRecurrence;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('routine_programs', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->text('description')->nullable();
            $table->string('schedule_day', 30)->nullable();
            $table->string('schedule_time', 30)->nullable();
            $table->string('recurrence', 20)->default(RoutineRecurrence::Weekly->value);
            $table->string('default_location')->nullable();
            $table->string('default_meeting_url', 500)->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_programs');
    }
};
