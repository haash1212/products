<?php

namespace App\Http\Controllers;

use App\Repositories\CustomerRepositoryInterface;
use App\Http\Requests\CustomerRequest;
use Exception;

class CustomerController extends Controller
{
    protected $customerRepository;

    public function __construct(CustomerRepositoryInterface $customerRepository)
    {
        $this->customerRepository = $customerRepository;
    }


    public function getCustomers()
    {
        try {
            $customers = $this->customerRepository->getAllCustomers();
            return response()->json(['customers' => $customers]);
        } catch (Exception $e) {
            return response()->json(['error' => 'An error occurred while retrieving customers', 'message' => $e->getMessage()], 500);
        }
    }


    public function editCustomer($id)
    {
        try {
            $customer = $this->customerRepository->getCustomerById($id);

            if ($customer) {
                return response()->json(['customer' => $customer]);
            }

            return response()->json(['error' => 'Customer not found'], 404);
        } catch (Exception $e) {
            return response()->json(['error' => 'An error occurred while retrieving the customer', 'message' => $e->getMessage()], 500);
        }
    }


    public function addCustomer(CustomerRequest $request)
    {
        try {
            $validated = $request->validated();
            $customerData = $this->customerRepository->prepareCustomerData($validated);
            $response = $this->customerRepository->createCustomer($customerData);

            if ($response['status'] == 201) {
                return response()->json(['message' => 'Customer added successfully']);
            }

            return response()->json(['error' => 'Failed to add customer'], 400);
        } catch (Exception $e) {
            return response()->json(['error' => 'An error occurred while adding the customer', 'message' => $e->getMessage()], 500);
        }
    }


    public function updateCustomer(CustomerRequest $request, $id)
    {
        try {
            $validated = $request->validated();

            $customerData = $this->customerRepository->prepareCustomerData($validated);

            $response = $this->customerRepository->updateCustomer($id, $customerData);

            if ($response['status'] == 200) {
                return response()->json(['message' => 'Customer updated successfully']);
            }

            return response()->json(['error' => 'Failed to update customer'], 400);
        } catch (Exception $e) {
            return response()->json(['error' => 'An error occurred while updating the customer', 'message' => $e->getMessage()], 500);
        }
    }


    public function deleteCustomer($id)
    {
        try {
            $response = $this->customerRepository->deleteCustomer($id);


            if ($response['status'] == 200) {
                return response()->json(['message' => 'Customer deleted successfully']);
            }

            return response()->json(['error' => 'Failed to delete customer'], 400);
        } catch (Exception $e) {
            return response()->json(['error' => 'An error occurred while deleting the customer', 'message' => $e->getMessage()], 500);
        }
    }
}

?>
