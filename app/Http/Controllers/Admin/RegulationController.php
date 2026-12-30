<?php

namespace App\Http\Controllers\Admin;

use App\Http\Requests\Admin\SaveK3DocumentRequest;
use App\Models\Regulation;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class RegulationController extends AbstractK3DocumentController
{
    protected function modelClass(): string
    {
        return Regulation::class;
    }

    protected function catalogKey(): string
    {
        return 'regulasi';
    }

    protected function inertiaIndexPage(): string
    {
        return 'admin/regulations/index';
    }

    protected function inertiaFormPage(): string
    {
        return 'admin/regulations/form';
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

    public function edit(Regulation $regulation): Response
    {
        return $this->renderEdit($regulation);
    }

    public function update(SaveK3DocumentRequest $request, Regulation $regulation): RedirectResponse
    {
        return $this->updateDocument($request, $regulation);
    }

    public function destroy(Request $request, Regulation $regulation): RedirectResponse
    {
        return $this->destroyDocument($request, $regulation);
    }
}
