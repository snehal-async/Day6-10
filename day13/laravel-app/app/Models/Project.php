<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    public const STATUSES = ['planned', 'active', 'completed'];

    protected $fillable = [
        'name',
        'description',
        'status',
    ];
}
