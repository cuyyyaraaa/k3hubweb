<?php

namespace App\Concerns;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\In;
use Illuminate\Validation\Rules\Unique;

trait ProfileValidationRules
{
    /**
     * Get the validation rules used to validate user profiles.
     *
     * @return array<string, array<int, In|Unique|ValidationRule|array<mixed>|string>>
     */
    protected function profileRules(?int $userId = null): array
    {
        return [
            'name' => $this->nameRules(),
            'email' => $this->emailRules($userId),
            'identity_number' => $this->identityNumberRules($userId),
            'unit_kerja' => $this->unitKerjaRules(),
        ];
    }

    /**
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function nameRules(): array
    {
        return ['required', 'string', 'max:255'];
    }

    /**
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function emailRules(?int $userId = null): array
    {
        return [
            'required',
            'string',
            'email',
            'max:255',
            $userId === null
                ? Rule::unique(User::class)
                : Rule::unique(User::class)->ignore($userId),
        ];
    }

    /**
     * @return array<int, Unique|ValidationRule|array<mixed>|string>
     */
    protected function identityNumberRules(?int $userId = null): array
    {
        return [
            'required',
            'string',
            'max:50',
            $userId === null
                ? Rule::unique(User::class, 'identity_number')
                : Rule::unique(User::class, 'identity_number')->ignore($userId),
        ];
    }

    /**
     * @return array<int, In|ValidationRule|array<mixed>|string>
     */
    protected function unitKerjaRules(): array
    {
        /** @var list<string> $options */
        $options = config('k3hub.unit_kerja_options', []);

        return [
            'required',
            'string',
            Rule::in($options),
        ];
    }
}
