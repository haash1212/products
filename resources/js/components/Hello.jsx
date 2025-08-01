import React, { useState, useEffect } from "react";
import "./Prod.css"; // ✅ Import the CSS

const ShopData = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        title: "",
        body_html: "",
        price: "",
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = () => {
        fetch("https://cow-tolerant-broadly.ngrok-free.app/api/shop", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
        })
            .then((res) => {
                if (!res.ok) throw new Error("API Error");
                return res.json();
            })
            .then((data) => {
                if (Array.isArray(data.products)) {
                    setProducts(data.products);
                } else {
                    setError("Invalid product format");
                }
            })
            .catch((err) => {
                console.error("❌ Fetch Error:", err);
                setError("Failed to fetch products");
            });
    };

    const handleAdd = () => {
        setFormData({ id: null, title: "", body_html: "", price: "" ,image: null});
        setIsEditMode(false);
        setShowForm(true);
    };

    const handleEdit = (product) => {
        setFormData({
            id: product.id,
            title: product.title,
            body_html: product.body_html || "",
            price: product.variants?.[0]?.price || "",
        });
        setIsEditMode(true);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            // TODO: Replace with DELETE API call
            setProducts(products.filter((p) => p.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEditMode) {
            // TODO: Replace with PUT API call
            setProducts(
                products.map((p) =>
                    p.id === formData.id
                        ? {
                              ...p,
                              title: formData.title,
                              body_html: formData.body_html,
                              variants: [{ price: formData.price }],
                          }
                        : p
                )
            );
        } else {
            // TODO: Replace with POST API call
            const newProduct = {
                id: Math.random(),
                title: formData.title,
                body_html: formData.body_html,
                variants: [{ price: formData.price }],
            };
            setProducts([newProduct, ...products]);
        }

        setShowForm(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="shop-container">
            <h2>🛍️ Product List</h2>
            {error && <p className="error-message">{error}</p>}

            <button onClick={handleAdd} className="add-btn">
                Add Product
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} className="product-form">
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Product Title"
                        required
                    />
                    <textarea
                        name="body_html"
                        value={formData.body_html}
                        onChange={handleChange}
                        placeholder="Product Description"
                        required
                    />
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Price"
                        required
                    />
                    <button type="submit" className="add-btn">
                        {isEditMode ? "Update Product" : "Add Product"}
                    </button>
                </form>
            )}

            {products.length > 0 ? (
                <table className="product-table" border={"2px"}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: product.body_html || "",
                                        }}
                                    />
                                </td>
                                <td>
                                    ₹{product.variants?.[0]?.price ?? "N/A"}
                                </td>
                                <td>
                                    {product?.image?.src ? (
                                        <img
                                            src={product.image.src}
                                            alt="Product"
                                            width="50"
                                            height="50"
                                        />
                                    ) : (
                                        "No image"
                                    )}
                                </td>
                                <td>
                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="edit-btn"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="delete-btn"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p>No products found.</p>
            )}
        </div>
    );
};

export default ShopData;
