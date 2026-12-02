
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './WarehouseEditForm.css';
import { updateWarehouse } from '../../redux/warehouseSlice';

function WarehouseEditForm({ warehouse, onSuccess, onCancel }) {
    const dispatch = useDispatch();

    const { loading, error } = useSelector((state) => state.warehouses);

    const [formData, setFormData] = useState({
        name: '',
        location: '',
        address: '',
        contactPerson: '',
        phone: ''
    });

    const [validationError, setValidationError] = useState('');

    useEffect(() => {
        if (warehouse) {
            setFormData({
                name: warehouse.name || '',
                location: warehouse.location || '',
                address: warehouse.address || '',
                contactPerson: warehouse.contactPerson || '',
                phone: warehouse.phone || ''
            });
        }
    }, [warehouse]);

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

        if (!warehouse?.id) {
            setValidationError('Warehouse ID is missing.');
            return;
        }

        if (!formData.name.trim()) {
            setValidationError('Warehouse name is required.');
            return;
        }

        if (!formData.location.trim()) {
            setValidationError('Warehouse location is required.');
            return;
        }

        if (
            formData.phone &&
            !/^\+?[0-9\s()-]{7,15}$/.test(formData.phone)
        ) {
            setValidationError('Please enter a valid phone number.');
            return;
        }

        try {
            await dispatch(
                updateWarehouse({
                    id: warehouse.id,
                    warehouseData: {
                        ...formData,
                        name: formData.name.trim(),
                        location: formData.location.trim()
                    }
                })
            ).unwrap();

            onSuccess?.();
        } catch (err) {
            console.error('Failed to update warehouse:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="warehouse-edit-form">
            {(validationError || error) && (
                <div className="alert alert-danger" role="alert">
                    {validationError || error}
                </div>
            )}

            <div className="mb-3">
                <label className="form-label">Warehouse Name *</label>
                <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Location *</label>
                <input
                    type="text"
                    name="location"
                    className="form-control"
                    value={formData.location}
                    onChange={handleChange}
                    required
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
                />
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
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
                    {loading ? 'Updating...' : 'Update Warehouse'}
                </button>
            </div>
        </form>
    );
}

export default WarehouseEditForm;
