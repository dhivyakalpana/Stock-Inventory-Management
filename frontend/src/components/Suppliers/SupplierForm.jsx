
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { createSupplier } from '../../redux/supplierSlice';

function SupplierForm({ onSuccess, onCancel }) {
    const dispatch = useDispatch();

    const { loading, error } = useSelector((state) => state.suppliers);

    const [formData, setFormData] = useState({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: ''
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

        if (!formData.name.trim()) {
            setValidationError('Supplier name is required.');
            return;
        }

        if (!formData.email.trim()) {
            setValidationError('Email address is required.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setValidationError('Please enter a valid email address.');
            return;
        }

        if (formData.phone && !/^\+?[0-9\s()-]{7,15}$/.test(formData.phone)) {
            setValidationError('Please enter a valid phone number.');
            return;
        }

        try {
            await dispatch(
                createSupplier({
                    ...formData,
                    name: formData.name.trim(),
                    email: formData.email.trim()
                })
            ).unwrap();

            onSuccess?.();
        } catch (err) {
            console.error('Failed to create supplier:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {(validationError || error) && (
                <div className="alert alert-danger" role="alert">
                    {validationError || error}
                </div>
            )}

            <div className="mb-3">
                <label className="form-label">Supplier Name *</label>
                <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter supplier name"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Contact Person</label>
                <input
                    type="text"
                    name="contactPerson"
                    className="form-control"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Enter contact person name"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Email Address *</label>
                <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea
                    name="address"
                    className="form-control"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter supplier address"
                />
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
                {onCancel && (
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                )}

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? 'Saving...' : 'Save Supplier'}
                </button>
            </div>
        </form>
    );
}

export default SupplierForm;
