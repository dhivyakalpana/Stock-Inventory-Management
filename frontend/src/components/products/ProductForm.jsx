
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { createProduct } from '../../redux/productSlice';

function ProductForm({ onSuccess }) {
    const dispatch = useDispatch();

    const { loading, error } = useSelector(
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

    const [validationError, setValidationError] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setValidationError('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (
            !formData.sku.trim() ||
            !formData.name.trim() ||
            formData.price === '' ||
            formData.quantity === '' ||
            formData.reorderLevel === ''
        ) {
            setValidationError('Please fill in all required fields.');
            return;
        }

        if (
            Number(formData.price) < 0 ||
            Number(formData.quantity) < 0 ||
            Number(formData.reorderLevel) < 0
        ) {
            setValidationError('Numeric values cannot be negative.');
            return;
        }

        const productData = {
            ...formData,
            price: Number(formData.price),
            quantity: Number(formData.quantity),
            reorderLevel: Number(formData.reorderLevel)
        };

        try {
            await dispatch(createProduct(productData)).unwrap();

            setFormData({
                sku: '',
                name: '',
                description: '',
                price: '',
                quantity: '',
                reorderLevel: ''
            });

            onSuccess?.();
        } catch (submitError) {
            setValidationError(
                typeof submitError === 'string'
                    ? submitError
                    : 'Unable to create product. Please check the details and try again.'
            );
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            {validationError && (
                <div className="alert alert-danger" role="alert">
                    {validationError}
                </div>
            )}

            {error && !validationError && (
                <div className="alert alert-danger" role="alert">
                    {typeof error === 'string'
                        ? error
                        : 'Something went wrong while creating the product.'}
                </div>
            )}

            <div className="row">

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Product SKU <span className="text-danger">*</span>
                    </label>

                    <input
                        type="text"
                        name="sku"
                        className="form-control"
                        placeholder="Example: PROD-001"
                        value={formData.sku}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <label className="form-label">
                        Product Name <span className="text-danger">*</span>
                    </label>

                    <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Enter product name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-12 mb-3">
                    <label className="form-label">
                        Description
                    </label>

                    <textarea
                        name="description"
                        className="form-control"
                        rows="3"
                        placeholder="Enter product description"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">
                        Price (₹) <span className="text-danger">*</span>
                    </label>

                    <input
                        type="number"
                        name="price"
                        className="form-control"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">
                        Initial Quantity <span className="text-danger">*</span>
                    </label>

                    <input
                        type="number"
                        name="quantity"
                        className="form-control"
                        min="0"
                        step="1"
                        placeholder="0"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-4 mb-3">
                    <label className="form-label">
                        Reorder Level <span className="text-danger">*</span>
                    </label>

                    <input
                        type="number"
                        name="reorderLevel"
                        className="form-control"
                        min="0"
                        step="1"
                        placeholder="10"
                        value={formData.reorderLevel}
                        onChange={handleChange}
                        required
                    />
                </div>

            </div>

            <div className="d-flex justify-content-end gap-2 mt-3">

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? 'Saving...' : 'Save Product'}
                </button>

            </div>

        </form>
    );
}

export default ProductForm;
