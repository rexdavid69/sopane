<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ProductApiController extends Controller
{
    public function heroProducts(): JsonResponse
    {
        $products = Product::inRandomOrder()
            ->take(6)
            ->select('id', 'name', 'image')
            ->get();

        return response()->json($products);
    }
}
