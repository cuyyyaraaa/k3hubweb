<?php

namespace App\Http\Controllers\Admin;

use App\Http\Requests\Admin\SaveK3DocumentRequest;
use App\Models\SniStandard;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SniStandardController extends AbstractK3DocumentController
{
    protected function modelClass(): string
    {
        return SniStandard::class;
    }

    protected function catalogKey(): string
    {
        return 'sni';
    }

    protected function inertiaIndexPage(): string
    {
        return 'admin/sni-standards/index';
    }

    protected function inertiaFormPage(): string
    {
        return 'admin/sni-standards/form';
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

    public function edit(SniStandard $sniStandard): Response
    {
        return $this->renderEdit($sniStandard);
    }

    public function update(SaveK3DocumentRequest $request, SniStandard $sniStandard): RedirectResponse
    {
        return $this->updateDocument($request, $sniStandard);
    }

    public function destroy(Request $request, SniStandard $sniStandard): RedirectResponse
    {
        return $this->destroyDocument($request, $sniStandard);
    }
}
