<?php

namespace App\Http\Requests\Admin;

class StoreChiliTypeRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255', 'unique:chili_types,name'],
            'growth_duration_days' => ['required', 'integer', 'min:30', 'max:365'],
            'description' => ['nullable', 'string'],
        ];
    }
}
