
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { updateProduct } from '../../redux/productSlice';
import './ProductEditForm.css';

function ProductEditForm({ product, onSuccess, onCancel }) {
    const dispatch = useDispatch();

    const { loading } = useSelector(
        (state) => state.products
    );

    const [formData, setFormData] = useState({
        sku: '',
        name: '',
        description: '',
        price: '',
        quantity: '',
        reorderLevel: ''
    });

    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (product) {
            setFormData({
                sku: product.sku || '',
                name: product.name || '',
                description: product.description || '',
                price: product.price ?? '',
                quantity: product.quantity ?? '',
                reorderLevel: product.reorderLevel ?? ''
            });

            setErrorMessage('');
        }
    }, [product]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setErrorMessage('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!product?.id) {
            setErrorMessage('Product ID is missing.');
            return;
        }

        if (
            !formData.sku.trim() ||
            !formData.name.trim() ||
            formData.price === '' ||
            formData.quantity === '' ||
            formData.reorderLevel === ''
        ) {
            setErrorMessage('Please fill in all required fields.');
            return;
        }

        const price = Number(formData.price);
        const quantity = Number(formData.quantity);
        const reorderLevel = Number(formData.reorderLevel);

        if (
            !Number.isFinite(price) ||
            !Number.isInteger(quantity) ||
            !Number.isInteger(reorderLevel) ||
            price < 0 ||
            quantity < 0 ||
            reorderLevel < 0
        ) {
            setErrorMessage(
                'Enter a valid non-negative price and whole-number quantities.'
            );
            return;
        }

        const updatedData = {
            ...formData,
            price,
            quantity,
            reorderLevel
        };

        try {
            await dispatch(
                updateProduct({
                    productId: product.id,
                    productData: updatedData
                })
            ).unwrap();

            onSuccess?.();
        } catch (error) {
            setErrorMessage(
                typeof error === 'string'
                    ? error
                    : 'Unable to update product. Please try again.'
            );
        }
    };

    return (
        <form className="product-edit-form" onSubmit={handleSubmit}>

            {errorMessage && (
                <div className="alert alert-danger" role="alert">
                    {errorMessage}
                </div>
            )}

            <div className="row">

                <div className="col-md-6 mb-3">
                    <label className="form-label">Product SKU *</label>
                    <input
                        type="text"
                        name="sku"
                        className="form-control"
                        value={formData.sku}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">Product Name *</label>
                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-12 mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                        name="description"
                        className="form-control"
                        rows="3"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">Price (₹) *</label>
                    <input
                        type="number"
                        name="price"
                        className="form-control"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">Quantity *</label>
                    <input
                        type="number"
                        name="quantity"
                        className="form-control"
                        min="0"
                        step="1"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">Reorder Level *</label>
                    <input
                        type="number"
                        name="reorderLevel"
                        className="form-control"
                        min="0"
                        step="1"
                        value={formData.reorderLevel}
                        onChange={handleChange}
                        required
                    />
                </div>

            </div>

            <div className="form-actions">

                <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? 'Updating...' : 'Update Product'}
                </button>

            </div>

        </form>
    );
}

export default ProductEditForm;
