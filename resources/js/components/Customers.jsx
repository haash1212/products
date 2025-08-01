import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Customers = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        getCustomers();
    }, []);

    async function getCustomers() {
        const url = "/api/get-customer-data";
        let response = await fetch(url);
        response = await response.json();

        console.log(response);
        setData(response.customers || []);
    }
    //delete
    const deleteCustomer = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this customer?");
    if (!confirmed) return;

    try {
        const response = await fetch(`/api/delete-customer/${id}`, {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
            },
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.message);
            // Update state to remove the customer from the UI
            setData((prevData) => prevData.filter((customer) => customer.id !== id));
        } else {
            alert(result.error || "Failed to delete customer");
        }
    } catch (error) {
        console.error("Error deleting customer:", error);
        alert("Failed to delete customer");
    }
};

    return (
        <>
            <h1>Customers Details</h1>
            <Link to="/add-customer">
                <button>Add Customer</button>
            </Link>
            <table>
                <tr>
                    <th>id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>phone</th>
                    <th>company</th>
                    <th>city</th>
                    <th>actions</th>
                </tr>
                {data.map((customer) => {
                    const address = customer.addresses && customer.addresses[0];
                    return (
                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{address ? address.first_name : "N/A"}</td>
                            <td>{customer.email}</td>
                            <td>{customer.phone}</td>
                            <td>{address ? address.company : "N/A"}</td>
                            <td>{address ? address.city : "N/A"}</td>
                            <td>
                                <Link to={`/edit-customer/${customer.id}`}>
                                    <button>Edit</button>
                                </Link>
                                <button
                                    onClick={() => deleteCustomer(customer.id)}>Delete</button>
                            </td>
                        </tr>
                    );
                })}
            </table>
        </>
    );
};
export default Customers;
