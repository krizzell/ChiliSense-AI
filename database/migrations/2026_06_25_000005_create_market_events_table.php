<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('market_events')) {
            return;
        }

        Schema::create('market_events', function (Blueprint $table) {
            $table->id();
            $table->string('event_name');
            $table->date('start_date');
            $table->date('end_date');
            $table->enum('impact_level', ['low', 'medium', 'high']);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('market_events');
    }
};
