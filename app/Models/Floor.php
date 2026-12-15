<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Floor extends Model
{
    //
    protected $table = 'floors';

    protected $fillable = [
        'name',
        'size',
        'events',
        'player_id',
    ];

    protected $casts = [
        'events' => 'array',
    ];
}
