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
        'skills',
        'images',
        'weapon',
        'buffs',
        'debuffs',
        'magics',
        'curses',
        'user_id',
    ];

    protected $casts = [
        'stats' => 'array',
        'skills' => 'array',
        'buffs' => 'array',
        'debuffs' => 'array',
        'magics' => 'array',
        'curses' => 'array',
        'images' => 'array',
        'weapon' => 'array',
    ];
}
