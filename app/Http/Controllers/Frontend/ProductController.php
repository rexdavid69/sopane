<?php

namespace App\Http\Controllers\frontend;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Models\Product;
use Inertia\inertia;

class ProductController extends Controller
{
    public function index()
{


    $products = Product::with(['specifications', 'features','manufacturer', 'category'])
        ->join('manufacturers', 'products.manufacturer_id', '=', 'manufacturers.id')
        ->orderBy('products.category_id')
        ->orderBy('manufacturers.name')
        ->orderBy('products.name')
        ->select('products.*')
        ->paginate(5000);

    return Inertia::render('frontend/products/index', [
        'products' => $products
    ]);
}

// Fetch product specs
    public function specs($productId): JsonResponse
    {
        $product = Product::find($productId);

        if (!$product) {
            return response()->json([
                'status' => 'error',
                'message' => 'Product not found'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'specifications' => $product->specifications ?? [],
        ]);
    }

    // Fetch product features
    public function features($productId): JsonResponse
    {
        $product = Product::find($productId);

        if (!$product) {
            return response()->json([
                'status' => 'error',
                'message' => 'Product not found'
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'features' => $product->features ?? [],
        ]);
    }

}
