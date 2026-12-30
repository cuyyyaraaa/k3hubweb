<?php

namespace App\Http\Requests\Admin;

use App\Enums\ContentStatus;
use App\Enums\DocumentLegalStatus;
use App\Models\BaseK3Document;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveK3DocumentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $maxPdfKb = (int) config('k3hub.uploads.pdf_max_kb', 20480);

        $routeName = (string) ($this->route()?->getName() ?? '');
        $table = match (true) {
            str_contains($routeName, 'sni-standards') => 'sni_standards',
            str_contains($routeName, 'skkni-standards') => 'skkni_standards',
            default => 'regulations',
        };

        $current = $this->route('regulation')
            ?? $this->route('sniStandard')
            ?? $this->route('skkniStandard');

        $replacedRules = ['nullable', 'integer', "exists:{$table},id"];
        if ($current instanceof BaseK3Document) {
            $replacedRules[] = Rule::notIn([$current->id]);
        }

        return [
            'title' => ['required', 'string', 'max:255'],
            'document_number' => ['nullable', 'string', 'max:150'],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'year' => ['nullable', 'integer', 'min:1950', 'max:2100'],
            'legal_status' => ['required', Rule::enum(DocumentLegalStatus::class)],
            'legal_note' => ['nullable', 'string', 'max:255'],
            'replaced_by_id' => $replacedRules,
            'abstract' => ['nullable', 'string', 'max:20000'],
            'external_url' => ['nullable', 'url:http,https', 'max:500'],
            'is_internal_only' => ['boolean'],
            'status' => ['required', Rule::in([ContentStatus::Draft->value, ContentStatus::Published->value])],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'file' => ['nullable', 'file', 'mimes:pdf', 'max:'.$maxPdfKb],
            'remove_file' => ['boolean'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['integer', 'exists:tags,id'],
        ];
    }
}
