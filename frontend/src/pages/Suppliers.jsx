
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, Pencil, Trash2, Plus } from 'lucide-react';

import {fetchSuppliers,deleteSupplier} from '../redux/supplierSlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import SearchInput from '../components/common/SearchInput';
import Pagination from '../components/common/Pagination';
import ExportButton from '../components/common/ExportButton';

import SupplierForm from '../components/suppliers/SupplierForm';
import SupplierEditForm from '../components/suppliers/SupplierEditForm';
import SupplierDetails from '../components/suppliers/SupplierDetails';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';

function Suppliers() {
    const dispatch = useDispatch();

    const {
        suppliers = [],
        loading,
        error
    } = useSelector((state) => state.suppliers);

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [supplierToDelete, setSupplierToDelete] = useState(null);

    useEffect(() => {
        dispatch(fetchSuppliers());
    }, [dispatch]);

    const filteredSuppliers = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return suppliers.filter((supplier) =>
            [
                supplier.name,
                supplier.contactPerson,
                supplier.email,
                supplier.phone,
                supplier.address
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(search)
                )
        );
    }, [suppliers, searchTerm]);

    const totalPages = Math.ceil(
        filteredSuppliers.length / DEFAULT_PAGE_SIZE
    );

    const paginatedSuppliers = filteredSuppliers.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleAddSuccess = () => {
        setShowAddModal(false);
        dispatch(fetchSuppliers());
    };

    const handleEditSuccess = () => {
        setSelectedSupplier(null);
        dispatch(fetchSuppliers());
    };

    const handleDelete = async () => {
        if (!supplierToDelete) return;

        try {
            await dispatch(
                deleteSupplier(supplierToDelete.id)
            ).unwrap();

            setSupplierToDelete(null);
            dispatch(fetchSuppliers());
        } catch (err) {
            console.error('Unable to delete supplier:', err);
        }
    };

    const columns = [
        {
            key: 'name',
            label: 'Supplier Name'
        },
        {
            key: 'contactPerson',
            label: 'Contact Person'
        },
        {
            key: 'email',
            label: 'Email'
        },
        {
            key: 'phone',
            label: 'Phone'
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (supplier) => (
                <div className="d-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        title="View supplier"
                        onClick={() => setSelectedSupplier({
                            ...supplier,
                            mode: 'view'
                        })}
                    >
                        <Eye size={15} />
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        title="Edit supplier"
                        onClick={() => setSelectedSupplier({
                            ...supplier,
                            mode: 'edit'
                        })}
                    >
                        <Pencil size={15} />
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title="Delete supplier"
                        onClick={() => setSupplierToDelete(supplier)}
                    >
                        <Trash2 size={15} />
                    </button>
                </div>
            )
        }
    ];

    if (loading && suppliers.length === 0) {
        return <LoadingSpinner message="Loading suppliers..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Suppliers"
                description="Manage your suppliers and their contact information."
                actionLabel="Add Supplier"
                actionIcon={Plus}
                onAction={() => setShowAddModal(true)}
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchSuppliers())}
                />
            )}

            <div className="card border-0 shadow-sm p-3 mb-3">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
                    <div style={{ minWidth: '250px', flex: 1 }}>
                        <SearchInput
                            value={searchTerm}
                            onChange={(value) => {
                                setSearchTerm(value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search suppliers..."
                        />
                    </div>

                    <ExportButton
                        data={filteredSuppliers}
                        filename="suppliers.csv"
                    />
                </div>
            </div>

            <div className="card border-0 shadow-sm p-3">
                {filteredSuppliers.length === 0 && !loading ? (
                    <EmptyState
                        title="No suppliers found"
                        message={
                            searchTerm
                                ? 'Try changing your search term.'
                                : 'Add your first supplier to get started.'
                        }
                    />
                ) : (
                    <>
                        <DataTable
                            columns={columns}
                            data={paginatedSuppliers}
                            loading={loading}
                            rowKey="id"
                            emptyMessage="No suppliers found."
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>

            {/* Add Supplier Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add New Supplier"
                size="medium"
            >
                <SupplierForm onSuccess={handleAddSuccess} />
            </Modal>

            {/* View Supplier Details */}
            <SupplierDetails
                supplier={
                    selectedSupplier?.mode === 'view'
                        ? selectedSupplier
                        : null
                }
                isOpen={selectedSupplier?.mode === 'view'}
                onClose={() => setSelectedSupplier(null)}
            />

            {/* Edit Supplier Modal */}
            <Modal
                isOpen={selectedSupplier?.mode === 'edit'}
                onClose={() => setSelectedSupplier(null)}
                title="Edit Supplier"
                size="medium"
            >
                {selectedSupplier?.mode === 'edit' && (
                    <SupplierEditForm
                        supplier={selectedSupplier}
                        onSuccess={handleEditSuccess}
                        onCancel={() => setSelectedSupplier(null)}
                    />
                )}
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={Boolean(supplierToDelete)}
                title="Delete Supplier"
                message={`Are you sure you want to delete "${supplierToDelete?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={handleDelete}
                onCancel={() => setSupplierToDelete(null)}
            />
        </div>
    );
}

export default Suppliers;
