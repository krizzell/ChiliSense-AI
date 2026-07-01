<?php

namespace App\Policies;

use App\Models\PriceHistory;
use App\Models\User;

class PriceHistoryPolicy extends AdminPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, PriceHistory $priceHistory): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, PriceHistory $priceHistory): bool
    {
        return $this->isAdmin($user);
    }

    public function import(User $user): bool
    {
        return $this->isAdmin($user);
    }
}
