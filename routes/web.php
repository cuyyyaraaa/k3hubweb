<?php

use App\Http\Controllers\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\Admin\AuditLogController as AdminAuditLogController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Admin\HelpGuideController as AdminHelpGuideController;
use App\Http\Controllers\Admin\RegulationController as AdminRegulationController;
use App\Http\Controllers\Admin\RoutineProgramController as AdminRoutineProgramController;
use App\Http\Controllers\Admin\RoutineRecordingUploadController as AdminRoutineRecordingUploadController;
use App\Http\Controllers\Admin\RoutineSessionController as AdminRoutineSessionController;
use App\Http\Controllers\Admin\SkkniStandardController as AdminSkkniStandardController;
use App\Http\Controllers\Admin\SniStandardController as AdminSniStandardController;
use App\Http\Controllers\Admin\TagController as AdminTagController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Member\AccountStatusController;
use App\Http\Controllers\Member\DashboardController;
use App\Http\Controllers\Member\FavoriteController;
use App\Http\Controllers\Member\RoutineEventController;
use App\Http\Controllers\Public\AboutController;
use App\Http\Controllers\Public\ArticleController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\EdukasiK3Controller;
use App\Http\Controllers\Public\FaqController;
use App\Http\Controllers\Public\HelpGuideController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\K3DocumentCatalogController;
use App\Http\Controllers\Public\K3ServiceController;
use App\Http\Controllers\Public\OrganizationStructureController;
use App\Http\Controllers\Public\SitemapController;
use App\Http\Controllers\Public\StaticInformationController;
use Illuminate\Support\Facades\Route;

// Public Portal Routes
Route::get('/', [HomeController::class, 'index'])->name('home');

// Poin 2: Layanan K3 & Poin 4: Data Hasil Pengujian (struktur di config/k3hub_fitur.php)
Route::get('/layanan-k3', [K3ServiceController::class, 'index'])->name('layanan.index');
Route::get('/layanan-k3/{slug}', [K3ServiceController::class, 'show'])->name('layanan.show');
Route::get('/data-hasil-pengujian', [K3ServiceController::class, 'testResults'])->name('data-hasil-pengujian');

// Poin 5: Informasi & Dokumen K3
Route::get('/regulasi-k3', [K3DocumentCatalogController::class, 'index'])->defaults('section', 'regulasi')->name('regulasi.index');
Route::get('/regulasi-k3/{slug}', [K3DocumentCatalogController::class, 'show'])->defaults('section', 'regulasi')->name('regulasi.show');
Route::get('/regulasi-k3/{slug}/berkas', [K3DocumentCatalogController::class, 'streamFile'])->defaults('section', 'regulasi')->name('regulasi.berkas');

Route::get('/sni-k3', [K3DocumentCatalogController::class, 'index'])->defaults('section', 'sni')->name('sni.index');
Route::get('/sni-k3/{slug}', [K3DocumentCatalogController::class, 'show'])->defaults('section', 'sni')->name('sni.show');
Route::get('/sni-k3/{slug}/berkas', [K3DocumentCatalogController::class, 'streamFile'])->defaults('section', 'sni')->name('sni.berkas');

Route::get('/skkni-k3', [K3DocumentCatalogController::class, 'index'])->defaults('section', 'skkni')->name('skkni.index');
Route::get('/skkni-k3/{slug}', [K3DocumentCatalogController::class, 'show'])->defaults('section', 'skkni')->name('skkni.show');
Route::get('/skkni-k3/{slug}/berkas', [K3DocumentCatalogController::class, 'streamFile'])->defaults('section', 'skkni')->name('skkni.berkas');

Route::get('/sop-layanan', [StaticInformationController::class, 'sopLayanan'])->name('sop-layanan');
Route::get('/jejaring-k3', [StaticInformationController::class, 'jejaringK3'])->name('jejaring-k3');

// Legacy /dokumen compatibility redirects
Route::get('/dokumen', [K3DocumentCatalogController::class, 'legacyIndex'])->name('dokumen.index');
Route::get('/dokumen/{slug}', [K3DocumentCatalogController::class, 'legacyShow'])->name('dokumen.show');
Route::get('/dokumen/{slug}/berkas', [K3DocumentCatalogController::class, 'legacyStream'])->name('dokumen.berkas');

// Poin 3: Pembinaan & E-Learning
Route::get('/pembinaan/p2hivaids', [StaticInformationController::class, 'elearningP2hivaids'])->name('pembinaan.p2hivaids');
Route::get('/pembinaan/kie-k3', [StaticInformationController::class, 'materiKieK3'])->name('pembinaan.kie-k3');
Route::get('/edukasi-k3', [EdukasiK3Controller::class, 'index'])->name('edukasi.index');
Route::get('/edukasi-k3/sesi/{routineSession:slug}', [EdukasiK3Controller::class, 'showSession'])->name('edukasi.session.show');
Route::get('/edukasi-k3/materi/{slug}', [K3DocumentCatalogController::class, 'show'])->defaults('section', 'edukasi')->name('edukasi.material.show');
Route::get('/edukasi-k3/materi/{slug}/berkas', [K3DocumentCatalogController::class, 'streamFile'])->defaults('section', 'edukasi')->name('edukasi.material.berkas');

Route::get('/artikel', [ArticleController::class, 'index'])->name('artikel.index');
Route::get('/artikel/{article:slug}', [ArticleController::class, 'show'])->name('artikel.show');
Route::get('/struktur-organisasi', [OrganizationStructureController::class, 'index'])->name('struktur-organisasi');
Route::get('/tentang', [AboutController::class, 'show'])->name('tentang');
Route::get('/hubungi-kami', [ContactController::class, 'index'])->name('hubungi-kami');
Route::post('/hubungi-kami', [ContactController::class, 'store'])->middleware('throttle:5,1')->name('hubungi-kami.store');
Route::get('/bantuan', [HelpGuideController::class, 'index'])->name('bantuan');
Route::post('/bantuan/{helpGuide:slug}/feedback', [HelpGuideController::class, 'feedback'])->middleware('throttle:20,1')->name('bantuan.feedback');
Route::get('/faq', [FaqController::class, 'index'])->name('faq');
Route::post('/faq/{faq}/feedback', [FaqController::class, 'feedback'])->middleware('throttle:20,1')->name('faq.feedback');
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

// Authenticated Non-Approved Waiting/Status Gate
Route::middleware(['auth'])->group(function () {
    Route::get('/status-akun', [AccountStatusController::class, 'show'])->name('account.status');
});

// Active Approved Member Routes
Route::middleware(['auth', 'approved'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('/member/favorit/{type}/{slug}', [FavoriteController::class, 'toggle'])->name('member.favorites.toggle');
    Route::get('/acara-rutin', [RoutineEventController::class, 'index'])->name('member.routine-events.index');
    Route::get('/acara-rutin/{routineSession:slug}', [RoutineEventController::class, 'show'])->name('member.routine-events.show');
    Route::get('/acara-rutin/{routineSession:slug}/rekaman', [RoutineEventController::class, 'streamRecording'])->name('member.routine-events.recording');
});

// Editorial Routes (Admin, Writer, Reviewer)
Route::middleware(['auth', 'approved', 'editorial'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/artikel', [AdminArticleController::class, 'index'])->name('articles.index');
    Route::get('/artikel/tambah', [AdminArticleController::class, 'create'])->name('articles.create');
    Route::post('/artikel', [AdminArticleController::class, 'store'])->name('articles.store');
    Route::get('/artikel/{article}/ubah', [AdminArticleController::class, 'edit'])->name('articles.edit');
    Route::put('/artikel/{article}', [AdminArticleController::class, 'update'])->name('articles.update');
    Route::delete('/artikel/{article}', [AdminArticleController::class, 'destroy'])->name('articles.destroy');
    Route::get('/artikel/{article}/tinjau', [AdminArticleController::class, 'review'])->name('articles.review');
    Route::post('/artikel/{article}/ajukan-review', [AdminArticleController::class, 'submitForReview'])->name('articles.submit-review');
    Route::post('/artikel/{article}/terbitkan', [AdminArticleController::class, 'approveAndPublish'])->name('articles.approve');
    Route::post('/artikel/{article}/minta-revisi', [AdminArticleController::class, 'requestRevision'])->name('articles.request-revision');
});

// Admin Panel Routes
Route::middleware(['auth', 'approved', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/pengguna', [AdminUserController::class, 'index'])->name('users.index');
    Route::post('/pengguna/{user}/setujui', [AdminUserController::class, 'approve'])->name('users.approve');
    Route::post('/pengguna/{user}/tolak', [AdminUserController::class, 'reject'])->name('users.reject');
    Route::post('/pengguna/{user}/nonaktifkan', [AdminUserController::class, 'suspend'])->name('users.suspend');
    Route::post('/pengguna/{user}/aktifkan', [AdminUserController::class, 'reactivate'])->name('users.reactivate');
    Route::post('/pengguna/{user}/reset-sandi', [AdminUserController::class, 'resetPassword'])->name('users.reset-password');
    Route::post('/pengguna/{user}/ubah-peran', [AdminUserController::class, 'toggleRole'])->name('users.toggle-role');

    // Dokumen K3 (Dipisah: 5.2 Regulasi, 5.4 SNI, 5.5 SKKNI)
    Route::get('/regulasi-k3', [AdminRegulationController::class, 'index'])->name('regulations.index');
    Route::get('/regulasi-k3/tambah', [AdminRegulationController::class, 'create'])->name('regulations.create');
    Route::post('/regulasi-k3', [AdminRegulationController::class, 'store'])->name('regulations.store');
    Route::get('/regulasi-k3/{regulation}/ubah', [AdminRegulationController::class, 'edit'])->name('regulations.edit');
    Route::put('/regulasi-k3/{regulation}', [AdminRegulationController::class, 'update'])->name('regulations.update');
    Route::delete('/regulasi-k3/{regulation}', [AdminRegulationController::class, 'destroy'])->name('regulations.destroy');

    Route::get('/sni-k3', [AdminSniStandardController::class, 'index'])->name('sni-standards.index');
    Route::get('/sni-k3/tambah', [AdminSniStandardController::class, 'create'])->name('sni-standards.create');
    Route::post('/sni-k3', [AdminSniStandardController::class, 'store'])->name('sni-standards.store');
    Route::get('/sni-k3/{sniStandard}/ubah', [AdminSniStandardController::class, 'edit'])->name('sni-standards.edit');
    Route::put('/sni-k3/{sniStandard}', [AdminSniStandardController::class, 'update'])->name('sni-standards.update');
    Route::delete('/sni-k3/{sniStandard}', [AdminSniStandardController::class, 'destroy'])->name('sni-standards.destroy');

    Route::get('/skkni-k3', [AdminSkkniStandardController::class, 'index'])->name('skkni-standards.index');
    Route::get('/skkni-k3/tambah', [AdminSkkniStandardController::class, 'create'])->name('skkni-standards.create');
    Route::post('/skkni-k3', [AdminSkkniStandardController::class, 'store'])->name('skkni-standards.store');
    Route::get('/skkni-k3/{skkniStandard}/ubah', [AdminSkkniStandardController::class, 'edit'])->name('skkni-standards.edit');
    Route::put('/skkni-k3/{skkniStandard}', [AdminSkkniStandardController::class, 'update'])->name('skkni-standards.update');
    Route::delete('/skkni-k3/{skkniStandard}', [AdminSkkniStandardController::class, 'destroy'])->name('skkni-standards.destroy');

    Route::post('/acara-rutin/program', [AdminRoutineProgramController::class, 'store'])->name('routine-programs.store');
    Route::put('/acara-rutin/program/{routineProgram}', [AdminRoutineProgramController::class, 'update'])->name('routine-programs.update');
    Route::delete('/acara-rutin/program/{routineProgram}', [AdminRoutineProgramController::class, 'destroy'])->name('routine-programs.destroy');

    Route::post('/acara-rutin/unggah-rekaman/chunk', [AdminRoutineRecordingUploadController::class, 'uploadChunk'])->name('routine-events.upload-chunk');
    Route::post('/acara-rutin/unggah-rekaman/selesai', [AdminRoutineRecordingUploadController::class, 'completeUpload'])->name('routine-events.upload-complete');
    Route::delete('/acara-rutin/unggah-rekaman/batal', [AdminRoutineRecordingUploadController::class, 'abortUpload'])->name('routine-events.upload-abort');

    Route::get('/acara-rutin', [AdminRoutineSessionController::class, 'index'])->name('routine-events.index');
    Route::get('/acara-rutin/tambah', [AdminRoutineSessionController::class, 'create'])->name('routine-events.create');
    Route::post('/acara-rutin', [AdminRoutineSessionController::class, 'store'])->name('routine-events.store');
    Route::get('/acara-rutin/{routineSession}/ubah', [AdminRoutineSessionController::class, 'edit'])->name('routine-events.edit');
    Route::put('/acara-rutin/{routineSession}', [AdminRoutineSessionController::class, 'update'])->name('routine-events.update');
    Route::delete('/acara-rutin/{routineSession}', [AdminRoutineSessionController::class, 'destroy'])->name('routine-events.destroy');

    Route::get('/kategori', [AdminCategoryController::class, 'index'])->name('categories.index');
    Route::post('/kategori', [AdminCategoryController::class, 'store'])->name('categories.store');
    Route::put('/kategori/{category}', [AdminCategoryController::class, 'update'])->name('categories.update');
    Route::delete('/kategori/{category}', [AdminCategoryController::class, 'destroy'])->name('categories.destroy');

    Route::get('/tag', [AdminTagController::class, 'index'])->name('tags.index');
    Route::post('/tag', [AdminTagController::class, 'store'])->name('tags.store');
    Route::put('/tag/{tag}', [AdminTagController::class, 'update'])->name('tags.update');
    Route::delete('/tag/{tag}', [AdminTagController::class, 'destroy'])->name('tags.destroy');

    Route::get('/faq', [AdminFaqController::class, 'index'])->name('faqs.index');
    Route::post('/faq', [AdminFaqController::class, 'store'])->name('faqs.store');
    Route::put('/faq/{faq}', [AdminFaqController::class, 'update'])->name('faqs.update');
    Route::delete('/faq/{faq}', [AdminFaqController::class, 'destroy'])->name('faqs.destroy');

    Route::get('/bantuan', [AdminHelpGuideController::class, 'index'])->name('help-guides.index');
    Route::post('/bantuan', [AdminHelpGuideController::class, 'store'])->name('help-guides.store');
    Route::put('/bantuan/{helpGuide}', [AdminHelpGuideController::class, 'update'])->name('help-guides.update');
    Route::delete('/bantuan/{helpGuide}', [AdminHelpGuideController::class, 'destroy'])->name('help-guides.destroy');

    Route::get('/pesan-kontak', [AdminContactMessageController::class, 'index'])->name('contact-messages.index');
    Route::put('/pesan-kontak/{contactMessage}', [AdminContactMessageController::class, 'update'])->name('contact-messages.update');
    Route::delete('/pesan-kontak/{contactMessage}', [AdminContactMessageController::class, 'destroy'])->name('contact-messages.destroy');

    Route::get('/audit-log', [AdminAuditLogController::class, 'index'])->name('audit-logs.index');
});

require __DIR__.'/settings.php';
