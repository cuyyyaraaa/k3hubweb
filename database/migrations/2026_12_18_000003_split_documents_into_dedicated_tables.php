<?php

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $createDocumentTable = static function (string $tableName): void {
            Schema::create($tableName, function (Blueprint $table) use ($tableName): void {
                $table->id();
                $table->foreignId('category_id')->constrained('categories')->restrictOnDelete();
                $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
                $table->foreignId('replaced_by_id')->nullable()->constrained($tableName)->nullOnDelete();
                $table->string('title');
                $table->string('document_number')->nullable()->index();
                $table->unsignedSmallInteger('year')->nullable()->index();
                $table->string('legal_status')->default(DocumentLegalStatus::Berlaku->value)->index();
                $table->string('legal_note')->nullable();
                $table->text('abstract')->nullable();
                $table->string('file_path')->nullable();
                $table->unsignedBigInteger('file_size')->nullable();
                $table->string('external_url')->nullable();
                $table->boolean('is_internal_only')->default(false)->index();
                $table->string('slug')->unique();
                $table->string('meta_title')->nullable();
                $table->string('meta_description')->nullable();
                $table->string('status')->default(ContentStatus::Draft->value)->index();
                $table->timestamp('published_at')->nullable();
                $table->unsignedInteger('view_count')->default(0);
                $table->unsignedInteger('download_count')->default(0);
                $table->timestamps();
            });
        };

        $createDocumentTable('regulations');
        $createDocumentTable('sni_standards');
        $createDocumentTable('skkni_standards');
        $createDocumentTable('education_materials');

        Schema::create('routine_session_education_materials', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('routine_session_id')->constrained('routine_sessions', indexName: 'rs_edu_session_fk')->cascadeOnDelete();
            $table->foreignId('education_material_id')->constrained('education_materials', indexName: 'rs_edu_material_fk')->cascadeOnDelete();
            $table->timestamp('created_at')->nullable();

            $table->unique(['routine_session_id', 'education_material_id'], 'rs_edu_mat_unique');
        });

        /** @var array<int, array{table: string, class: string, new_id: int, old_replaced_by_id: int|null}> $idMap */
        $idMap = [];

        if (Schema::hasTable('documents')) {
            $rows = DB::table('documents')->orderBy('id')->get();

            foreach ($rows as $row) {
                [$targetTable, $targetClass] = match ((string) $row->type) {
                    'sni' => ['sni_standards', 'App\\Models\\SniStandard'],
                    'skkni' => ['skkni_standards', 'App\\Models\\SkkniStandard'],
                    'edukasi' => ['education_materials', 'App\\Models\\EducationMaterial'],
                    default => ['regulations', 'App\\Models\\Regulation'],
                };

                $newId = DB::table($targetTable)->insertGetId([
                    'category_id' => $row->category_id,
                    'created_by' => $row->created_by,
                    'replaced_by_id' => null,
                    'title' => $row->title,
                    'document_number' => $row->document_number,
                    'year' => $row->year,
                    'legal_status' => $row->legal_status,
                    'legal_note' => $row->legal_note,
                    'abstract' => $row->abstract,
                    'file_path' => $row->file_path,
                    'file_size' => $row->file_size,
                    'external_url' => $row->external_url,
                    'is_internal_only' => (bool) $row->is_internal_only,
                    'slug' => $row->slug,
                    'meta_title' => $row->meta_title,
                    'meta_description' => $row->meta_description,
                    'status' => $row->status,
                    'published_at' => $row->published_at,
                    'view_count' => $row->view_count,
                    'download_count' => $row->download_count,
                    'created_at' => $row->created_at,
                    'updated_at' => $row->updated_at,
                ]);

                $idMap[(int) $row->id] = [
                    'table' => $targetTable,
                    'class' => $targetClass,
                    'new_id' => $newId,
                    'old_replaced_by_id' => $row->replaced_by_id !== null ? (int) $row->replaced_by_id : null,
                ];
            }

            foreach ($idMap as $entry) {
                $oldReplacedId = $entry['old_replaced_by_id'];
                if ($oldReplacedId !== null && isset($idMap[$oldReplacedId]) && $idMap[$oldReplacedId]['table'] === $entry['table']) {
                    DB::table($entry['table'])
                        ->where('id', $entry['new_id'])
                        ->update(['replaced_by_id' => $idMap[$oldReplacedId]['new_id']]);
                }
            }

            if (Schema::hasTable('routine_session_documents')) {
                $pivots = DB::table('routine_session_documents')->get();
                foreach ($pivots as $pivot) {
                    $docId = (int) $pivot->document_id;
                    if (isset($idMap[$docId]) && $idMap[$docId]['table'] === 'education_materials') {
                        DB::table('routine_session_education_materials')->insertOrIgnore([
                            'routine_session_id' => $pivot->routine_session_id,
                            'education_material_id' => $idMap[$docId]['new_id'],
                            'created_at' => $pivot->created_at,
                        ]);
                    }
                }
            }

            if (Schema::hasTable('content_tags')) {
                $tagRows = DB::table('content_tags')
                    ->where('taggable_type', 'App\\Models\\Document')
                    ->get();

                foreach ($tagRows as $tagRow) {
                    $oldDocId = (int) $tagRow->taggable_id;
                    if (isset($idMap[$oldDocId])) {
                        DB::table('content_tags')
                            ->where('id', $tagRow->id)
                            ->update([
                                'taggable_type' => $idMap[$oldDocId]['class'],
                                'taggable_id' => $idMap[$oldDocId]['new_id'],
                            ]);
                    } else {
                        DB::table('content_tags')->where('id', $tagRow->id)->delete();
                    }
                }
            }
        }

        $oldFavorites = Schema::hasTable('user_favorites')
            ? DB::table('user_favorites')->get()
            : collect();

        Schema::dropIfExists('user_favorites');

        Schema::create('user_favorites', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('favoritable_type');
            $table->unsignedBigInteger('favoritable_id');
            $table->timestamp('created_at')->nullable();

            $table->index(['favoritable_type', 'favoritable_id']);
            $table->unique(['user_id', 'favoritable_type', 'favoritable_id'], 'user_favorites_unique');
        });

        foreach ($oldFavorites as $fav) {
            $oldDocId = (int) $fav->document_id;
            if (isset($idMap[$oldDocId])) {
                DB::table('user_favorites')->insertOrIgnore([
                    'user_id' => $fav->user_id,
                    'favoritable_type' => $idMap[$oldDocId]['class'],
                    'favoritable_id' => $idMap[$oldDocId]['new_id'],
                    'created_at' => $fav->created_at,
                ]);
            }
        }

        Schema::dropIfExists('routine_session_documents');
        Schema::dropIfExists('documents');
    }

    public function down(): void
    {
        Schema::dropIfExists('routine_session_education_materials');
        Schema::dropIfExists('education_materials');
        Schema::dropIfExists('skkni_standards');
        Schema::dropIfExists('sni_standards');
        Schema::dropIfExists('regulations');
        Schema::dropIfExists('user_favorites');

        Schema::create('documents', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('category_id')->constrained('categories')->restrictOnDelete();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('replaced_by_id')->nullable()->constrained('documents')->nullOnDelete();
            $table->string('title');
            $table->string('document_number')->nullable()->index();
            $table->string('type')->index();
            $table->unsignedSmallInteger('year')->nullable()->index();
            $table->string('legal_status')->default(DocumentLegalStatus::Berlaku->value)->index();
            $table->string('legal_note')->nullable();
            $table->text('abstract')->nullable();
            $table->string('file_path')->nullable();
            $table->unsignedBigInteger('file_size')->nullable();
            $table->string('external_url')->nullable();
            $table->boolean('is_internal_only')->default(false)->index();
            $table->string('slug')->unique();
            $table->string('meta_title')->nullable();
            $table->string('meta_description')->nullable();
            $table->string('status')->default(ContentStatus::Draft->value)->index();
            $table->timestamp('published_at')->nullable();
            $table->unsignedInteger('view_count')->default(0);
            $table->unsignedInteger('download_count')->default(0);
            $table->timestamps();
        });

        Schema::create('routine_session_documents', function (Blueprint $table): void {
            $table->foreignId('routine_session_id')->constrained('routine_sessions')->cascadeOnDelete();
            $table->foreignId('document_id')->constrained('documents')->cascadeOnDelete();
            $table->timestamp('created_at')->nullable();

            $table->primary(['routine_session_id', 'document_id']);
        });

        Schema::create('user_favorites', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('document_id')->constrained('documents')->cascadeOnDelete();
            $table->timestamp('created_at')->nullable();

            $table->unique(['user_id', 'document_id']);
        });
    }
};
