<?php

namespace App\Policies;

use App\Models\Article;
use App\Models\User;

class ArticlePolicy extends AdminPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function view(User $user, Article $article): bool
    {
        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, Article $article): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, Article $article): bool
    {
        return $this->isAdmin($user);
    }
}
