<?php

namespace App\Http\Requests\Admin;

use App\Enums\RoutineRecurrence;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class SaveRoutineProgramRequest extends FormRequest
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
        return [
            'name' => ['required', 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:2000'],
            'schedule_day' => ['nullable', 'string', 'max:30'],
            'schedule_time' => ['nullable', 'string', 'max:30'],
            'recurrence' => ['required', Rule::enum(RoutineRecurrence::class)],
            'default_location' => ['nullable', 'string', 'max:255'],
            'default_meeting_url' => ['nullable', 'url:http,https', 'max:500'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:999'],
        ];
    }
}
