<?php

namespace App\Http\Requests\Admin;

class UpdateWeatherDataRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'location_id' => ['required', 'exists:locations,id'],
            'temperature' => ['nullable', 'numeric'],
            'humidity' => ['nullable', 'numeric', 'min:0', 'max:100'],
            'rainfall' => ['nullable', 'numeric', 'min:0'],
            'wind_speed' => ['nullable', 'numeric', 'min:0'],
            'recorded_at' => ['required', 'date'],
        ];
    }
}
