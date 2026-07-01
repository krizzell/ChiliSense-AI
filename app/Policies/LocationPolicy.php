<?php

namespace App\Policies;

use App\Models\Location;
use App\Models\User;

class LocationPolicy extends AdminPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, Location $location): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, Location $location): bool
    {
        return $this->isAdmin($user);
    }
}
