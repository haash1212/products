<?php

namespace App\Repositories;

interface CustomerRepositoryInterface
{
    public function getAllCustomers();
    public function getCustomerById($id);
    public function createCustomer(array $customerData);
    public function updateCustomer($id, array $customerData);
    public function deleteCustomer($id);
    public function prepareCustomerData($validated);
}

?>
