<?php

namespace App\Http\Requests\Admin;

use App\Enums\ArticleType;
use App\Enums\ContentStatus;
use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user instanceof User
            && $user->isApproved()
            && ($user->isAdmin() || $user->isWriter());
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $maxImageKb = (int) config('k3hub.uploads.image_max_kb', 5120);
        $user = $this->user();

        $allowedStatuses = $user instanceof User && $user->isAdmin()
            ? [
                ContentStatus::Draft->value,
                ContentStatus::PendingReview->value,
                ContentStatus::NeedsRevision->value,
                ContentStatus::Published->value,
            ]
            : [
                ContentStatus::Draft->value,
                ContentStatus::PendingReview->value,
            ];

        return [
            'title' => ['required', 'string', 'max:255'],
            'type' => ['required', Rule::enum(ArticleType::class)],
            'category_id' => ['nullable', 'integer', 'exists:categories,id'],
            'content' => ['required', 'string'],
            'excerpt' => ['nullable', 'string', 'max:1000'],
            'event_date' => ['nullable', 'date'],
            'location' => ['nullable', 'string', 'max:255'],
            'status' => ['required', Rule::in($allowedStatuses)],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'cover_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:'.$maxImageKb],
            'remove_cover' => ['boolean'],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['integer', 'exists:tags,id'],
        ];
    }
}
