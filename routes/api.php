    <?php

    use Illuminate\Http\Request;
    use Illuminate\Support\Facades\Route;
    use App\Http\Controllers\ProductController;
    use App\Http\Controllers\CustomerController;

    /*
    |--------------------------------------------------------------------------
    | API Routes
    |--------------------------------------------------------------------------
    |
    | Here is where you can register API routes for your application. These
    | routes are loaded by the RouteServiceProvider and all of them will
    | be assigned to the "api" middleware group. Make something great!
    |
    */

    Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
        return $request->user();
    });

   Route::middleware('verify.shopify')->group(function () {

    Route::controller(ProductController::class)->group(function () {
    Route::get('/get-shop-data', 'getShopData');
    Route::get('/edit-product/{id}', 'editProduct');
    Route::put('/update-product/{id}', 'updateProduct')->name("updateProducts");
    Route::post('/products', 'addProduct');
    Route::delete('/delete-products/{id}', 'deleteProduct');
});

   Route::controller(CustomerController::class)->group(function () {
    Route::get('/get-customer-data', 'getCustomers');
    Route::delete('/delete-customer/{id}', 'deleteCustomer');
    Route::post('/add-customer', 'addCustomer');
    Route::get('/get-customer/{id}', 'editCustomer');
    Route::put('/update-customer/{id}', 'updateCustomer')->name("updateCustomer");
});
});
