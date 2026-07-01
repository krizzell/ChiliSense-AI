<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('predictions')) {
            return;
        }

        Schema::create('predictions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('chili_type_id')->constrained()->cascadeOnDelete();
            $table->foreignId('location_id')->constrained()->cascadeOnDelete();
            $table->date('planting_date');
            $table->date('estimated_harvest_date');
            $table->decimal('predicted_price', 12, 2);
            $table->decimal('price_min', 12, 2)->nullable();
            $table->decimal('price_max', 12, 2)->nullable();
            $table->integer('risk_score')->nullable();
            $table->enum('risk_level', ['low', 'medium', 'high']);
            $table->text('recommendation')->nullable();
            $table->timestamps();

            $table->index('user_id');
            $table->index('chili_type_id');
            $table->index('location_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('predictions');
    }
};
