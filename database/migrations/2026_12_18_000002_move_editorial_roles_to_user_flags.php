<?php

use App\Models\Role;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->boolean('is_writer')->default(false)->index()->after('role_id');
            $table->boolean('is_reviewer')->default(false)->index()->after('is_writer');
        });

        $memberRoleId = DB::table('roles')->where('name', Role::MEMBER)->value('id');
        if ($memberRoleId === null) {
            $memberRoleId = DB::table('roles')->insertGetId([
                'name' => Role::MEMBER,
                'label' => 'Pegawai / Penguji K3',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        $writerRoleId = DB::table('roles')->where('name', 'writer')->value('id');
        if ($writerRoleId !== null) {
            DB::table('users')
                ->where('role_id', $writerRoleId)
                ->update([
                    'role_id' => $memberRoleId,
                    'is_writer' => true,
                    'updated_at' => now(),
                ]);

            DB::table('roles')->where('id', $writerRoleId)->delete();
        }

        $reviewerRoleId = DB::table('roles')->where('name', 'reviewer')->value('id');
        if ($reviewerRoleId !== null) {
            DB::table('users')
                ->where('role_id', $reviewerRoleId)
                ->update([
                    'role_id' => $memberRoleId,
                    'is_reviewer' => true,
                    'updated_at' => now(),
                ]);

            DB::table('roles')->where('id', $reviewerRoleId)->delete();
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropIndex(['is_writer']);
            $table->dropIndex(['is_reviewer']);
            $table->dropColumn(['is_writer', 'is_reviewer']);
        });
    }
};
