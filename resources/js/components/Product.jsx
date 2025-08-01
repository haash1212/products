import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Prod.css";

const Product = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        getProduct();
    }, []);

    async function getProduct() {
        try {
            const url = "/api/get-shop-data";
            let response = await fetch(url);

            if (!response.ok) {
                throw new Error("Failed to fetch products.");
            }

            const result = await response.json();
            setData(result.products || []);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );
        if (!confirmed) return;

        try {
            const response = await fetch(`/api/delete-products/${id}`, {
                method: "DELETE",
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message);
                setData((prevData) =>
                    prevData.filter((product) => product.id !== id)
                ); // Update state after deletion
            } else {
                alert(result.error || "Failed to delete product");
            }
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product");
        }
    };

    if (loading) {
        return <div>Loading products...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <>
            <h1>Product Details</h1>
            <button onClick={() => navigate("/add-product")}>
                Add Product
            </button>

            <table className="responsive-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Image</th>
                        <th>Actions</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((datas) => (
                        <tr key={datas.id}>
                            <td>{datas.id}</td>
                            <td>{datas.title}</td>
                            <td>
                                <div
                                    dangerouslySetInnerHTML={{
                                        __html:
                                            datas.body_html ||
                                            "No description available",
                                    }}
                                />
                            </td>
                            <td>{datas.variants[0]?.price || "N/A"}</td>
                            <td>{datas.variants[0]?.inventory_quantity||"N/A"}</td>
                            <td>
                                {datas?.image?.src ? (
                                    <img
                                        src={datas.image.src}
                                        alt="Product"
                                        width="50"
                                        height="50"
                                    />
                                ) : (
                                    "No image"
                                )}
                            </td>
                            <td>
                                <Link
                                    to={`/edit-products/${datas.id}`}
                                    className="edit-link">Edit</Link>
                            </td>
                            <td>
                                <button
                                    onClick={() => handleDelete(datas.id)}
                                    className="delete-button">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default Product;
