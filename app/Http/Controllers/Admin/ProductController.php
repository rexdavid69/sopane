<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Manufacturer;
use App\Models\ManufacturerCategory;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->string('search', ''));

        $products = Product::with([
                'category:id,name',
                'manufacturer:id,name',
                'manufacturerCategory:id,name',
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(25)
            ->withQueryString()
            ->through(function (Product $product) {
                return [
                    'id' => $product->id,
                    'name' => $product->name,
                    'description' => $product->description,
                    'image' => $product->image,
                    'category' => $product->category?->name,
                    'manufacturer' => $product->manufacturer?->name,
                    'manufacturer_category' => $product->manufacturerCategory?->name,
                    'price' => $product->price,
                    'stock' => $product->stock,
                ];
            });

        return Inertia::render('admin/products/index', [
            'filters' => [
                'search' => $search,
            ],
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/products/create', [
            'manufacturers' => Manufacturer::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'categories' => Category::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'manufacturerCategories' => ManufacturerCategory::select('id', 'name', 'manufacturer_id', 'category_id')
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateProduct($request);

        DB::transaction(function () use ($request, $validated) {
            $imagePath = null;

            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('products', 'public');
            }

            $product = Product::create([
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'price' => $validated['price'],
                'stock' => $validated['stock'],
                'image' => $imagePath,
                'manufacturer_id' => $validated['manufacturer_id'] ?? null,
                'category_id' => $validated['category_id'] ?? null,
                'manufacturer_category_id' => $validated['manufacturer_category_id'] ?? null,
            ]);

            if (! empty($validated['features'])) {
                foreach ($validated['features'] as $feature) {
                    if (! empty($feature['feature'])) {
                        $product->features()->create([
                            'feature' => $feature['feature'],
                        ]);
                    }
                }
            }

            if (! empty($validated['specifications'])) {
                foreach ($validated['specifications'] as $specification) {
                    if (
                        ! empty($specification['key']) &&
                        array_key_exists('value', $specification)
                    ) {
                        $product->specifications()->create([
                            'key' => $specification['key'],
                            'value' => $specification['value'] ?? '',
                        ]);
                    }
                }
            }
        });

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product created successfully.');
    }

    public function edit(Product $product): Response
    {
        $product->load(['features:id,product_id,feature', 'specifications:id,product_id,key,value']);

        return Inertia::render('admin/products/edit', [
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'description' => $product->description,
                'price' => $product->price,
                'stock' => $product->stock,
                'image' => $product->image,
                'manufacturer_id' => $product->manufacturer_id,
                'category_id' => $product->category_id,
                'manufacturer_category_id' => $product->manufacturer_category_id,
                'features' => $product->features->map(fn ($feature) => [
                    'id' => $feature->id,
                    'feature' => $feature->feature,
                ])->values(),
                'specifications' => $product->specifications->map(fn ($specification) => [
                    'id' => $specification->id,
                    'key' => $specification->key,
                    'value' => $specification->value,
                ])->values(),
            ],
            'manufacturers' => Manufacturer::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'categories' => Category::select('id', 'name')
                ->orderBy('name')
                ->get(),
            'manufacturerCategories' => ManufacturerCategory::select('id', 'name', 'manufacturer_id', 'category_id')
                ->orderBy('name')
                ->get(),
        ]);
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $this->validateProduct($request, $product->id);

        DB::transaction(function () use ($request, $product, $validated) {
            $imagePath = $product->image;

            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('products', 'public');
            }

            $product->update([
                'name' => $validated['name'],
                'description' => $validated['description'] ?? null,
                'price' => $validated['price'],
                'stock' => $validated['stock'],
                'image' => $imagePath,
                'manufacturer_id' => $validated['manufacturer_id'] ?? null,
                'category_id' => $validated['category_id'] ?? null,
                'manufacturer_category_id' => $validated['manufacturer_category_id'] ?? null,
            ]);

            $product->features()->delete();
            if (! empty($validated['features'])) {
                foreach ($validated['features'] as $feature) {
                    if (! empty($feature['feature'])) {
                        $product->features()->create([
                            'feature' => $feature['feature'],
                        ]);
                    }
                }
            }

            $product->specifications()->delete();
            if (! empty($validated['specifications'])) {
                foreach ($validated['specifications'] as $specification) {
                    if (
                        ! empty($specification['key']) &&
                        array_key_exists('value', $specification)
                    ) {
                        $product->specifications()->create([
                            'key' => $specification['key'],
                            'value' => $specification['value'] ?? '',
                        ]);
                    }
                }
            }
        });

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        DB::transaction(function () use ($product) {
            $product->features()->delete();
            $product->specifications()->delete();
            $product->delete();
        });

        return redirect()
            ->route('admin.products.index')
            ->with('success', 'Product deleted successfully.');
    }

    protected function validateProduct(Request $request, ?int $productId = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'manufacturer_id' => [
                'nullable',
                'integer',
                Rule::exists('manufacturers', 'id'),
            ],
            'category_id' => [
                'nullable',
                'integer',
                Rule::exists('categories', 'id'),
            ],
            'manufacturer_category_id' => [
                'nullable',
                'integer',
                Rule::exists('manufacturer_categories', 'id'),
            ],
            'features' => ['nullable', 'array'],
            'features.*.feature' => ['nullable', 'string', 'max:255'],
            'specifications' => ['nullable', 'array'],
            'specifications.*.key' => ['nullable', 'string', 'max:255'],
            'specifications.*.value' => ['nullable', 'string'],
        ]);
    }
}