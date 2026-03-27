<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use App\Models\Manufacturer;
use App\Models\Product;

class ManufacturerController extends Controller
{
    public function index()
    {
        $manufacturers = Manufacturer::select('id', 'name', 'logo')->get();

        return Inertia::render('frontend/manufacturerspage', [
            'manufacturers' => $manufacturers
        ]);
    }

public function show($id)
{
    $manufacturer = Manufacturer::findOrFail($id);

    $products = Product::with([
        'category',
        'manufacturerCategory',
        'features',
        'specifications'
    ])
    ->leftJoin(
        'manufacturer_categories',
        'products.manufacturer_category_id',
        '=',
        'manufacturer_categories.id'
    )
    ->where('products.manufacturer_id', $id)
    ->orderBy('manufacturer_categories.sort_priority', 'asc') // only sort by priority
    ->select('products.*')
    ->get();

    $categories = [];

    foreach ($products as $product) {

        $categoryName = $product->category->name ?? 'Other';
        $subcategoryName = $product->manufacturerCategory->name ?? 'General';

        // transform features
        $product->features = $product->features
            ->pluck('feature')
            ->values()
            ->toArray();

        // transform specifications
        $product->specifications = $product->specifications
            ->mapWithKeys(fn ($spec) => [$spec->key => $spec->value]);

        if (!isset($categories[$categoryName])) {
            $categories[$categoryName] = [];
        }

        if (!isset($categories[$categoryName][$subcategoryName])) {
            $categories[$categoryName][$subcategoryName] = [];
        }

        $categories[$categoryName][$subcategoryName][] = $product;
    }

    return Inertia::render('frontend/manufacturer-products', [
        'manufacturer' => $manufacturer,
        'categories' => $categories
    ]);
}
}
