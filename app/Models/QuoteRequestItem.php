<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class QuoteRequestItem extends Model
{
    protected $fillable = [
        'quote_request_id',
        'product_id',
        'quantity',
        'product_name_snapshot',
        'sku_snapshot',
        'unit_price_snapshot',
        'line_total_snapshot',
        'admin_unit_price',
        'admin_line_total',
        'customer_notes',
        'admin_notes',
    ];

    protected $casts = [
        'unit_price_snapshot' => 'decimal:2',
        'line_total_snapshot' => 'decimal:2',
        'admin_unit_price' => 'decimal:2',
        'admin_line_total' => 'decimal:2',
    ];

    public function quoteRequest(): BelongsTo
    {
        return $this->belongsTo(QuoteRequest::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
