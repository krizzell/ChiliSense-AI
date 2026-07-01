<?php

namespace App\Http\Requests\Admin;

class UpdateLocationRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'province' => ['required', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:255'],
            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],
        ];
    }
}
