import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./EditCustomer.css";

const EditCustomer = () => {
    const [customer, setCustomer] = useState({
        first_name: "",
        email: "",
        phone: "",
        company: "",
        city: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCustomer = async () => {
            const response = await fetch(`/api/get-customer/${id}`);
            const result = await response.json();

            if (response.ok) {
                const customerData = result.customer;
                const address =
                    customerData.addresses && customerData.addresses[0];

                setCustomer({
                    first_name: customerData.first_name || "",
                    email: customerData.email || "",
                    phone: customerData.phone || "",
                    company: address ? address.company : "",
                    city: address ? address.city : "",
                });
            } else {
                setError(result.error || "Failed to fetch customer data");
            }
        };

        fetchCustomer();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomer({
            ...customer,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const response = await fetch(`/api/update-customer/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(customer),
        });

        const result = await response.json();
        setLoading(false);

        if (response.ok) {
            alert("Customer updated successfully!");
            navigate("/customers");
        } else {
            setError(result.error || "Failed to update customer");
        }
    };

    return (
        <div className="form-container">
            <h3>Edit Customer</h3>
            <form onSubmit={handleSubmit} className="form">
                <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={customer.first_name}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={customer.email}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={customer.phone}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={customer.company}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={customer.city}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="form-button"
                >
                    {loading ? "Updating..." : "Update Customer"}
                </button>
            </form>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
};

export default EditCustomer;
