<?php

namespace App\Policies;

use App\Models\User;

abstract class AdminPolicy
{
    protected function isAdmin(User $user): bool
    {
        return $user->role === 'admin';
    }
}
