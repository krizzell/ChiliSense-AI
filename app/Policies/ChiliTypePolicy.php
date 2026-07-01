<?php

namespace App\Policies;

use App\Models\ChiliType;
use App\Models\User;

class ChiliTypePolicy extends AdminPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, ChiliType $chiliType): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, ChiliType $chiliType): bool
    {
        return $this->isAdmin($user);
    }
}
