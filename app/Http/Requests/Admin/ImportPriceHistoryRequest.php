<?php

namespace App\Http\Requests\Admin;

class ImportPriceHistoryRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'file' => ['required', 'file', 'mimes:csv,txt', 'max:5120'],
        ];
    }
}
