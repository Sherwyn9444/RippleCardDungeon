<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Player extends Model
{
    //
    protected $table = 'players';

    protected $fillable = [
        'name',
        'description',
        'stats',
        'user_id',
    ];

    protected $casts = [
        'stats' => 'array',
    ];
}
