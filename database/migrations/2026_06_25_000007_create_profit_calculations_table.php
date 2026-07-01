<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('profit_calculations')) {
            return;
        }

        Schema::create('profit_calculations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('prediction_id')->unique()->constrained()->cascadeOnDelete();
            $table->decimal('land_area', 10, 2);
            $table->decimal('seed_cost', 12, 2);
            $table->decimal('fertilizer_cost', 12, 2);
            $table->decimal('labor_cost', 12, 2);
            $table->decimal('other_cost', 12, 2)->nullable();
            $table->decimal('estimated_yield', 12, 2);
            $table->decimal('gross_income', 15, 2);
            $table->decimal('total_cost', 15, 2);
            $table->decimal('net_profit', 15, 2);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('profit_calculations');
    }
};
