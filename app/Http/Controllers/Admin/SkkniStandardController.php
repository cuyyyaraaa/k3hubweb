<?php

namespace App\Http\Controllers\Admin;

use App\Http\Requests\Admin\SaveK3DocumentRequest;
use App\Models\SkkniStandard;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SkkniStandardController extends AbstractK3DocumentController
{
    protected function modelClass(): string
    {
        return SkkniStandard::class;
    }

    protected function catalogKey(): string
    {
        return 'skkni';
    }

    protected function inertiaIndexPage(): string
    {
        return 'admin/skkni-standards/index';
    }

    protected function inertiaFormPage(): string
    {
        return 'admin/skkni-standards/form';
    }

    public function index(Request $request): Response
    {
        return $this->renderIndex($request);
    }

    public function create(): Response
    {
        return $this->renderCreate();
    }

    public function store(SaveK3DocumentRequest $request): RedirectResponse
    {
        return $this->storeDocument($request);
    }

    public function edit(SkkniStandard $skkniStandard): Response
    {
        return $this->renderEdit($skkniStandard);
    }

    public function update(SaveK3DocumentRequest $request, SkkniStandard $skkniStandard): RedirectResponse
    {
        return $this->updateDocument($request, $skkniStandard);
    }

    public function destroy(Request $request, SkkniStandard $skkniStandard): RedirectResponse
    {
        return $this->destroyDocument($request, $skkniStandard);
    }
}
