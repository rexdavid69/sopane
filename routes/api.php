<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductApiController;
use App\Http\Controllers\Api\ManufacturerApiController;





Route::get('/hero-products', [ProductApiController::class, 'heroProducts']);
Route::get('/featured-manufacturers', [ManufacturerApiController::class, 'featured']);
