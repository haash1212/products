import React, { useState } from "react";
import './AddProductForm.css'; // Import the CSS file for styling

const AddProduct = () => {
    const [newProduct, setNewProduct] = useState({
        title: '',
        body_html: '',
        price: '',
        inventory_quantity:'',
        image: null,
    });

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewProduct({ ...newProduct, image: file });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('title', newProduct.title);
        formData.append('description', newProduct.body_html);
        formData.append('price', newProduct.price);
        formData.append('inventory_quantity', newProduct.inventory_quantity);
        formData.append('image', newProduct.image); // image field

        const response = await fetch('/api/products', {  // This should match your route
            method: 'POST',
            body: formData,
        });

        const result = await response.json();
        console.log(result);

        if (response.ok) {
            alert("Product added successfully!");
        } else {
            alert(result.error || "Failed to add product");
        }
    };

    return (
        <div className="form-container">
            <h1>Add New Product</h1>
            <form onSubmit={handleSubmit} className="form">
                <div className="form-group">
                    <label>Title:</label>
                    <input
                        type="text"
                        value={newProduct.title}
                        onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label>Description:</label>
                    <textarea
                        value={newProduct.body_html}
                        onChange={(e) => setNewProduct({ ...newProduct, body_html: e.target.value })}
                        className="form-textarea"
                    />
                </div>
                <div className="form-group">
                    <label>Price:</label>
                    <input
                        type="text"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label>Quantity</label>
                    <input
                        type="text"
                        value={newProduct.inventory_quantity}
                        onChange={(e) => setNewProduct({ ...newProduct, inventory_quantity: e.target.value })}
                        className="form-input"
                    />
                </div>
                <div className="form-group">
                    <label>Image:</label>
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="form-file"
                    />
                </div>
                <button type="submit" className="form-button">Add Product</button>
            </form>
        </div>
    );
};

export default AddProduct;
