import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddCustomer.css";

const AddCustomer = () => {
    const [newCustomer, setNewCustomer] = useState({
        first_name: "",
        email: "",
        phone: "",
        company: "",
        city: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewCustomer({
            ...newCustomer,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const response = await fetch("/api/add-customer", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newCustomer),
        });

        const result = await response.json();
        console.log("cutomers",result);
        setLoading(false);

        if (response.ok) {
            alert("Customer added successfully!");
            navigate("/customers");
        } else {
            setError(result.error || "Failed to add customer");
        }
    };

    return (
        <div className="form-container">
            <h3>Add New Customer</h3>
            <form onSubmit={handleSubmit} className="form">
                <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={newCustomer.first_name}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={newCustomer.email}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={newCustomer.phone}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={newCustomer.company}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={newCustomer.city}
                    onChange={handleInputChange}
                    className="form-input"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="form-button"
                >
                    {loading ? "Adding..." : "Add Customer"}
                </button>
            </form>
            {error && <p className="error-message">{error}</p>}
        </div>
    );
};

export default AddCustomer;
