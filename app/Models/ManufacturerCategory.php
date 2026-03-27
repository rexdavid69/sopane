<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ManufacturerCategory extends Model
{
    use HasFactory;

    protected $table = 'manufacturer_categories';

    protected $fillable = [
        'manufacturer_id',
        'category_id',
        'name',
        'sort_priority',
        'slug',
        'parent_id',
    ];

    public function manufacturer(): BelongsTo
    {
        return $this->belongsTo(Manufacturer::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(ManufacturerCategory::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(ManufacturerCategory::class, 'parent_id');
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class, 'manufacturer_category_id');
    }
}
