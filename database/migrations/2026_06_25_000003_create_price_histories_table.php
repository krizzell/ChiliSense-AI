<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('price_histories')) {
            return;
        }

        Schema::create('price_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chili_type_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->constrained()->cascadeOnDelete();
            $table->decimal('price', 12, 2);
            $table->date('recorded_at');
            $table->timestamps();

            $table->index('chili_type_id');
            $table->index('location_id');
            $table->index('recorded_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('price_histories');
    }
};
