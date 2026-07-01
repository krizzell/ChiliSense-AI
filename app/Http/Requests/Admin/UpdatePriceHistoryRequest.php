<?php

namespace App\Http\Requests\Admin;

class UpdatePriceHistoryRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'chili_type_id' => ['required', 'exists:chili_types,id'],
            'location_id' => ['required', 'exists:locations,id'],
            'price' => ['required', 'numeric', 'min:0'],
            'recorded_at' => ['required', 'date'],
        ];
    }
}
