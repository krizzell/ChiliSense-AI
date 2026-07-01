<?php

namespace App\Http\Requests\Admin;

use Illuminate\Validation\Rule;

class UpdateArticleRequest extends AdminFormRequest
{
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('articles', 'slug')->ignore($this->route('article')),
            ],
            'category' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'thumbnail' => ['nullable', 'image', 'max:2048'],
        ];
    }
}
