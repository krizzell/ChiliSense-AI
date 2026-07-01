<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('chili_types')) {
            return;
        }

        Schema::create('chili_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->integer('growth_duration_days');
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('chili_types');
    }
};
