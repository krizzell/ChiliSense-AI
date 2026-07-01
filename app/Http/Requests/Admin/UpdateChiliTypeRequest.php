<?php

namespace App\Http\Requests\Admin;

use Illuminate\Validation\Rule;

class UpdateChiliTypeRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('chili_types', 'name')->ignore($this->route('chili_type')),
            ],
            'growth_duration_days' => ['required', 'integer', 'min:30', 'max:365'],
            'description' => ['nullable', 'string'],
        ];
    }
}
