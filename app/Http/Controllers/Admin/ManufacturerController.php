<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Manufacturer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ManufacturerController extends Controller
{
    public function index()
    {
        $manufacturers = Manufacturer::latest()
            ->select('id', 'name', 'logo', 'description', 'created_at')
            ->get();

        return Inertia::render('admin/manufacturer/index', [
            'manufacturers' => $manufacturers,
        ]);
    }

    public function create()
    {
        return Inertia::render('admin/manufacturer/create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        if ($request->hasFile('logo')) {
            $validated['logo'] = $request->file('logo')->store('manufacturers', 'public');
        }

        Manufacturer::create($validated);

        return redirect()
            ->route('admin.manufacturers.index')
            ->with('success', 'Manufacturer created successfully.');
    }

    public function edit($id)
    {
        $manufacturer = Manufacturer::findOrFail($id);

        return Inertia::render('admin/manufacturer/edit', [
            'manufacturer' => $manufacturer,
        ]);
    }

    public function update(Request $request, $id)
    {
        $manufacturer = Manufacturer::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);

        if ($request->hasFile('logo')) {
            if ($manufacturer->logo && Storage::disk('public')->exists($manufacturer->logo)) {
                Storage::disk('public')->delete($manufacturer->logo);
            }

            $validated['logo'] = $request->file('logo')->store('manufacturers', 'public');
        }

        $manufacturer->update($validated);

        return redirect()
            ->route('admin.manufacturers.index')
            ->with('success', 'Manufacturer updated successfully.');
    }

    public function destroy($id)
    {
        $manufacturer = Manufacturer::findOrFail($id);

        if ($manufacturer->logo && Storage::disk('public')->exists($manufacturer->logo)) {
            Storage::disk('public')->delete($manufacturer->logo);
        }

        $manufacturer->delete();

        return redirect()
            ->route('admin.manufacturers.index')
            ->with('success', 'Manufacturer deleted successfully.');
    }
}
