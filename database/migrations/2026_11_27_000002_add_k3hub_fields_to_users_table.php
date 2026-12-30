<?php

use App\Enums\UserStatus;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('role_id')->nullable()->after('id')->constrained('roles')->nullOnDelete();
            $table->string('identity_number')->nullable()->unique()->after('email');
            $table->string('unit_kerja')->nullable()->after('identity_number');
            $table->string('status')->default(UserStatus::Pending->value)->after('unit_kerja')->index();
            $table->text('status_reason')->nullable()->after('status');
            $table->foreignId('approved_by')->nullable()->after('status_reason')->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable()->after('approved_by');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['role_id']);
            $table->dropForeign(['approved_by']);
            $table->dropColumn([
                'role_id',
                'identity_number',
                'unit_kerja',
                'status',
                'status_reason',
                'approved_by',
                'approved_at',
            ]);
        });
    }
};
