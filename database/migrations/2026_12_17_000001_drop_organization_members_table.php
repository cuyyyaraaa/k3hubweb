<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('organization_members');
    }

    public function down(): void
    {
        // Fitur data personel organisasi dihapus permanen.
    }
};
