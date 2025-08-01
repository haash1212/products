<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProductrRequest;
use Illuminate\Support\Facades\Auth;
use Kyon147\Shopify\Facades\Shopify;
use App\Models\user;
use Exception;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function getShopData()
    {
        $shop =Auth::user();
        $shopData = $shop->api()->rest('GET', '/admin/products.json');
        $products=[];

        if(isset($shopData['body']['products'])){
            $products=$shopData['body']['products'];
            info("product",[$products]);
        }

        return response()->json(['products' => $products]);
    }


public function deleteProduct($id)
{
    $shop = Auth::user();
    $shopData = $shop->api()->rest('DELETE', "/admin/products/{$id}.json");

    if ($shopData['status'] === 200)
    {
        return response()->json(['message' => 'Product deleted successfully']);
    }

    return response()->json(['error' => 'Failed to delete product'], 500);
}


public function editProduct($id)
    {
        try {

            $shop = Auth::user();
            $shopData = $shop->api()->rest('GET', "/admin/products/{$id}.json");
            info("edit", [$shopData]);

            if (isset($shopData['body']['product'])) {
                return response()->json(['product' => $shopData['body']['product']]);
            }

            return response()->json(['error' => 'Product not found'], 404);

        } catch (Exception $e) {

            return response()->json(['error' => 'An error occurred while retrieving the product', 'message' => $e->getMessage()], 500);
        }
    }

public function updateProduct(ProductrRequest $request, $id)
{
    $shop = Auth::user();
    $validated = $request->validated();

    $productData = [
        'product' => [
            'id' => $id,
            'title' => $validated['title'],
            'body_html' => $validated['description'],
            'variants' => [
                [
                    'price' => $validated['price'],
                    'inventory_quantity' => $validated['inventory_quantity'],
                ]
            ],
        ]
    ];

    if ($request->hasFile('image')) {

        $image = $request->file('image');
        $imageContent = file_get_contents($image->getRealPath());
        $imageBase64 = base64_encode($imageContent);

        $productData['product']['images'] = [
            [
                'attachment' => $imageBase64,
                'filename' => $image->getClientOriginalName(),
            ]
        ];
    }
    $response = $shop->api()->rest('PUT', "/admin/products/{$id}.json", $productData);
    info("data",[$response]);

    if ($response['status'] === 200) {
        return response()->json($response['body']['product']);
    } else {
        return response()->json(['error' => 'Failed to update product'], 500);
    }
}


public function addProduct(ProductrRequest $request)
{
    $shop = Auth::user();
    $validated = $request->validated();

    $productData = [
        'product' => [
            'title' => $validated['title'],
            'body_html' => $validated['description'],
            'variants' => [
                [
                    'price' => $validated['price'],
                    'inventory_quantity' => $validated['inventory_quantity'],
                ]
            ],
        ]
    ];

    if ($request->hasFile('image')) {
        $image = $request->file('image');
        $path = $image->store('products', 'public');
        $imageUrl = asset('storage/' . $path);

        $imageBase64 = base64_encode(file_get_contents($image->getRealPath()));
        $productData['product']['images'] = [
            [
                'attachment' => $imageBase64,
                'filename' => $image->getClientOriginalName(),
            ]
        ];
    } else
     {
        info("No image uploaded");
     }

    $shopData = $shop->api()->rest('POST', "/admin/products.json", $productData);
    info("shop",[$shopData]);
    if ($shopData['status'] === 200) {
        return response()->json($shopData['body']['product']);
    } else {
        return response()->json(['error' => 'Failed to add product', 'response' => $shopData], 500);
    }
}


}
