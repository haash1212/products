import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import './EditProducts.css';  // CSS for styling

const EditProduct = () => {
    const { id } = useParams(); // Get the product ID from URL params
    const [product, setProduct] = useState({
        title: "",
        body_html: "",
        variants: [{ price: "", image: { src: "" },inventory_quantity:"" }],  // Price and Image under variants
    });
    const [loading, setLoading] = useState(true);
    const [imagePreview, setImagePreview] = useState(null); // For storing the image preview URL
    const navigate = useNavigate();

    // Fetch the product data based on the ID
    useEffect(() => {
        fetchProductData();
    }, [id]);

    async function fetchProductData() {
        try {
            const response = await fetch(`/api/edit-product/${id}`);
            if (!response.ok) throw new Error("Failed to fetch product data.");

            const data = await response.json();
            setProduct(data.product || {});
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    }

    // Handle form submission for updating the product
    const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedProduct = new FormData();  // Use FormData to send form data including files

        updatedProduct.append("title", product.title);
        updatedProduct.append("body_html", product.body_html);

        // Append price under variants
        updatedProduct.append("price", product.variants[0].price);

        // Append image if a new one is selected, else use the existing image URL
        if (product.variants[0].image.file) {
            updatedProduct.append("image", product.variants[0].image.file);
        } else if (product.variants[0].image.src) {
            updatedProduct.append("image", product.variants[0].image.src); // Use the existing image URL
        }

        try {
            const response = await fetch(`/api/update-product/${id}`, {
                method: "PUT",
                headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),  // Send the FormData as body
            });

            const result = await response.json();

            if (response.ok) {
                alert("Product updated successfully!");
                navigate(`/product`);
            } else {
                alert(result.error || "Failed to update product.");
            }
        } catch (err) {
            console.error("Error updating product:", err);
            alert("Failed to update product.");
        }
    };

    // Loading state display
    if (loading) return <div>Loading product...</div>;

    return (
        <div className="form-container">
            <h1>Edit Product</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title:</label>
                    <input
                        type="text"
                        value={product.title || ""}
                        onChange={(e) =>
                            setProduct({ ...product, title: e.target.value })
                        }
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        value={product.body_html || ""}
                        onChange={(e) =>
                            setProduct({
                                ...product,
                                body_html: e.target.value,
                            })
                        }
                    />
                </div>
                <div>
                    <label>Price:</label>
                    <input
                        type="text"
                        value={product.variants[0]?.price || ""}
                        onChange={(e) =>
                            setProduct({
                                ...product,
                                variants: [
                                    {
                                        ...product.variants[0],
                                        price: e.target.value,
                                    },
                                ],
                            })
                        }
                    />
                </div>
                <div>
                    <label>Quantity:</label>
                    <input
                        type="text"
                        value={product.variants[0]?.inventory_quantity || ""}
                        onChange={(e) =>
                            setProduct({
                                ...product,
                                variants: [
                                    {
                                        ...product.variants[0],
                                        inventory_quantity: e.target.value,
                                    },
                                ],
                            })
                        }
                    />
                </div>
                <div>
                    <label>Image:</label>
                    <input
                        type="file"
                        accept="image/*" // Only allow image files
                        onChange={(e) => {
                            const file = e.target.files[0];  // Get the selected file
                            if (file) {
                                setProduct({
                                    ...product,
                                    variants: [
                                        {
                                            ...product.variants[0],
                                            image: { file },
                                        },
                                    ],
                                });

                                // Set image preview
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                    setImagePreview(reader.result);  // Set image preview URL
                                };
                                reader.readAsDataURL(file);
                            }
                        }}
                    />
                    {/* Image preview if selected */}
                    {imagePreview && <img src={imagePreview} alt="Preview" width="100" height="100" />}
                    {/* Display existing image if no new image is selected */}
                    {product.variants[0]?.image?.src && !imagePreview && (
                        <div>
                            <h4>Current Image:</h4>
                            <img src={product.variants[0].image.src} alt="Current Image" width="100" height="100" />
                        </div>
                    )}
                </div>
                <button type="submit">Update Product</button>
            </form>
        </div>
    );
};

export default EditProduct;
