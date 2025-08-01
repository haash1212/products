<?php

use Illuminate\Support\Facades\Route;
use Kyon147\Laravel\Shopify\Http\Middleware\AuthenticateShopify;
use App\Http\Controllers\ShopifyController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return view('welcome');
})->middleware(['verify.shopify'])->name('home');







Route::get('/login', function () {
    return view('login'); // create resources/views/login.blade.php
})->name('login');








Route::get('/shopify/install', [ShopifyController::class, 'install']);
Route::get('/shopify/callback', [ShopifyController::class, 'callback']);
Route::middleware('shopify.auth')->group(function () {
    Route::get('/shop', [ShopifyController::class, 'getShopData']);
});
Route::get('/about', function () {
    return view('about'); // Assuming you have an 'about.blade.php' file
});

Route::get('/contact', function () {
    return view('contact'); // Assuming you have a 'contact.blade.php' file
});

Route::get('/more', function () {
    return view('more'); // Assuming you have a 'more.blade.php' file
});

