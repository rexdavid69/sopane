<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Manufacturer;
use App\Models\Product;
use Illuminate\Http\JsonResponse;

class ManufacturerApiController extends Controller
{
    // Fetch all manufacturers
    public function index(): JsonResponse
    {
        $manufacturers = Manufacturer::select('id', 'name', 'logo')->get();

        return response()->json([
            'status' => 'success',
            'manufacturers' => $manufacturers
        ]);
    }

    // Fetch a single manufacturer + products grouped
    public function show($id): JsonResponse
    {
        $manufacturer = Manufacturer::select('id', 'name', 'logo', 'description')
            ->find($id);

        if (!$manufacturer) {
            return response()->json([
                'status' => 'error',
                'message' => 'Manufacturer not found'
            ], 404);
        }

        $products = Product::where('manufacturer_id', $id)
    ->leftJoin('manufacturer_categories', 'products.manufacturer_category_id', '=', 'manufacturer_categories.id')
    ->with([
        'category:id,name',
        'manufacturerCategory:id,name,sort_priority'
    ])
    ->orderBy('manufacturer_categories.sort_priority', 'asc')
    ->select([
        'id',
        'name',
        'description',
        'price',
        'image',
        'stock',
        'category_id',
        'manufacturer_category_id',
        'manufacturer_id'
    ])
    ->get();

        $groupedCategories = [];

        foreach ($products as $product) {
            $category = $product->category?->name ?? 'Uncategorized';
            $subcategory = $product->manufacturerCategory?->name ?? 'General';

            $groupedCategories[$category][$subcategory][] = [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'price' => $product->price,
                'image' => $product->image,
                'stock_status' => $product->stock > 0 ? 'in_stock' : 'out_of_stock',
            ];
        }

        return response()->json([
            'status' => 'success',
            'manufacturer' => $manufacturer,
            'groupedCategories' => $groupedCategories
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

    // Fetch featured manufacturers (for hero slider / partners marquee)
    public function featured(): JsonResponse
    {
        $manufacturers = Manufacturer::whereNotNull('logo')
            ->inRandomOrder()
            ->take(6)
            ->select('id', 'logo') // only fetch logo + id
            ->get();

        return response()->json([
            'status' => 'success',
            'manufacturers' => $manufacturers
        ]);
    }
}
