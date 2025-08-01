<?php


// app/Repositories/CustomerRepository.php

namespace App\Repositories;

use Illuminate\Support\Facades\Auth;
use App\Models\user;

class CustomerRepository implements CustomerRepositoryInterface
{
   public function prepareCustomerData($validated)
    {
        return [
            'first_name' => $validated['first_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'company' => $validated['company'],
            'city' => $validated['city'],
            'addresses' => [
                [
                    'company' => $validated['company'],
                    'city' => $validated['city'],
                    'phone' => $validated['phone'],
                ]
            ]
        ];
    }
    public function getAllCustomers()
    {
        $customer = Auth::user();
        $response = $customer->api()->rest('GET', '/admin/customers.json');

        if (isset($response['body']['customers'])) {
            return $response['body']['customers'];
        }

        return [];
    }


    public function getCustomerById($id)
    {
        $customer = Auth::user();
        $response = $customer->api()->rest('GET', "/admin/customers/{$id}.json");

        if (isset($response['body']['customer'])) {
            return $response['body']['customer'];
        }

        return null;
    }

    public function createCustomer(array $customerData)
    {
        $customer = Auth::user();
        $response = $customer->api()->rest('POST', '/admin/customers.json', ['customer' => $customerData]);

        return $response;
    }


    public function updateCustomer($id, array $customerData)
    {
        $customer = Auth::user();
        $response = $customer->api()->rest('PUT', "/admin/customers/{$id}.json", ['customer' => $customerData]);

        return $response;
    }


    public function deleteCustomer($id)
    {
        $customer = Auth::user();
        $response = $customer->api()->rest('DELETE', "/admin/customers/{$id}.json");
        info("data",[$response]);

        return $response;
    }
}


?>
