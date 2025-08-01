import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import Product from './Product';
import EditProduct from './EditProduct';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Customers from './Customers';
import EditCustomer from './EditCustomer';
import Navbar from './Navbar';
import AddCustomer from './AddCustomer';
import AddProduct from './AddProduct';

function Example() {
    const token = window.sessionToken;

    // Fetch shop data using API
    const callApi = async () => {
        const apiUrl = 'https://cow-tolerant-broadly.ngrok-free.app/api/shop';
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,  // Replace with actual token method
        };

        try {
            const response = await fetch(apiUrl, { method: 'GET', headers });
            if (response.ok) {
                const data = await response.json();
                console.log('Shop Data:', data);
            } else {
                throw new Error('Failed to fetch shop data');
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        // Call API when the component is mounted
        callApi();
    }, [token]); // Re-run when token changes (if needed)

    return (
        <BrowserRouter>
        <Navbar/>
            <Routes>
                <Route path="/" element={<Product />} />
                <Route path="/edit-products/:id" element={<EditProduct />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/add-customer" element={<AddCustomer />} />
                <Route path="/edit-customer/:id" element={<EditCustomer />} />
                <Route path="/customers" element={<Customers />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Example;

if (document.getElementById('app')) {
    const Index = ReactDOM.createRoot(document.getElementById("app"));

    Index.render(
        <React.StrictMode>
            <Example />
        </React.StrictMode>
    );
}
