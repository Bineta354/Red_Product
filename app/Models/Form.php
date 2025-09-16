<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Form extends Model
{
    use HasFactory;

    protected $fillable = [
        'form_type',
        'form_data',
        'submitted_by'
    ];

    protected $casts = [
        'form_data' => 'array'
    ];
}