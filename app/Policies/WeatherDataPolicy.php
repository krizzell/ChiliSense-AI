<?php

namespace App\Policies;

use App\Models\User;
use App\Models\WeatherData;

class WeatherDataPolicy extends AdminPolicy
{
    public function viewAny(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, WeatherData $weatherData): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, WeatherData $weatherData): bool
    {
        return $this->isAdmin($user);
    }
}
