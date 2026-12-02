import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, Pencil, Trash2, Plus } from 'lucide-react';

import {
    fetchWarehouses,
    deleteWarehouse
} from '../redux/warehouseSlice';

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

import WarehouseForm from '../components/warehouses/WarehouseForm';
import WarehouseEditForm from '../components/warehouses/WarehouseEditForm';
import WarehouseDetails from '../components/warehouses/WarehouseDetails';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';

function Warehouses() {
    const dispatch = useDispatch();

    const {
        warehouses = [],
        loading,
        error
    } = useSelector((state) => state.warehouses);

    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedWarehouse, setSelectedWarehouse] = useState(null);
    const [warehouseToDelete, setWarehouseToDelete] = useState(null);

    useEffect(() => {
        dispatch(fetchWarehouses());
    }, [dispatch]);

    const filteredWarehouses = useMemo(() => {
        const search = searchTerm.toLowerCase().trim();

        return warehouses.filter((warehouse) =>
            [
                warehouse.name,
                warehouse.location,
                warehouse.address,
                warehouse.contactPerson,
                warehouse.phone
            ]
                .filter(Boolean)
                .some((value) =>
                    String(value).toLowerCase().includes(search)
                )
        );
    }, [warehouses, searchTerm]);

    const totalPages = Math.ceil(
        filteredWarehouses.length / DEFAULT_PAGE_SIZE
    );

    const paginatedWarehouses = filteredWarehouses.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleAddSuccess = () => {
        setShowAddModal(false);
        dispatch(fetchWarehouses());
    };

    const handleEditSuccess = () => {
        setSelectedWarehouse(null);
        dispatch(fetchWarehouses());
    };

    const handleDelete = async () => {
        if (!warehouseToDelete) return;

        try {
            await dispatch(
                deleteWarehouse(warehouseToDelete.id)
            ).unwrap();

            setWarehouseToDelete(null);
            dispatch(fetchWarehouses());
        } catch (err) {
            console.error('Unable to delete warehouse:', err);
        }
    };

    const columns = [
        {
            key: 'name',
            label: 'Warehouse Name'
        },
        {
            key: 'location',
            label: 'Location'
        },
        {
            key: 'contactPerson',
            label: 'Contact Person'
        },
        {
            key: 'phone',
            label: 'Phone'
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (warehouse) => (
                <div className="d-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-info"
                        title="View warehouse"
                        onClick={() =>
                            setSelectedWarehouse({
                                ...warehouse,
                                mode: 'view'
                            })
                        }
                    >
                        <Eye size={15} />
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        title="Edit warehouse"
                        onClick={() =>
                            setSelectedWarehouse({
                                ...warehouse,
                                mode: 'edit'
                            })
                        }
                    >
                        <Pencil size={15} />
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title="Delete warehouse"
                        onClick={() => setWarehouseToDelete(warehouse)}
                    >
                        <Trash2 size={15} />
                    </button>
                </div>
            )
        }
    ];

    if (loading && warehouses.length === 0) {
        return <LoadingSpinner message="Loading warehouses..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Warehouses"
                description="Manage warehouse locations and contact information."
                actionLabel="Add Warehouse"
                actionIcon={Plus}
                onAction={() => setShowAddModal(true)}
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchWarehouses())}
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
                            placeholder="Search warehouses..."
                        />
                    </div>

                    <ExportButton
                        data={filteredWarehouses}
                        filename="warehouses.csv"
                    />
                </div>
            </div>

            <div className="card border-0 shadow-sm p-3">
                {filteredWarehouses.length === 0 && !loading ? (
                    <EmptyState
                        title="No warehouses found"
                        message={
                            searchTerm
                                ? 'Try changing your search term.'
                                : 'Add your first warehouse to get started.'
                        }
                    />
                ) : (
                    <>
                        <DataTable
                            columns={columns}
                            data={paginatedWarehouses}
                            loading={loading}
                            rowKey="id"
                            emptyMessage="No warehouses found."
                        />

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </>
                )}
            </div>

            {/* Add Warehouse */}
            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add New Warehouse"
                size="medium"
            >
                <WarehouseForm onSuccess={handleAddSuccess} />
            </Modal>

            {/* View Warehouse */}
            <WarehouseDetails
                warehouse={
                    selectedWarehouse?.mode === 'view'
                        ? selectedWarehouse
                        : null
                }
                isOpen={selectedWarehouse?.mode === 'view'}
                onClose={() => setSelectedWarehouse(null)}
            />

            {/* Edit Warehouse */}
            <Modal
                isOpen={selectedWarehouse?.mode === 'edit'}
                onClose={() => setSelectedWarehouse(null)}
                title="Edit Warehouse"
                size="medium"
            >
                {selectedWarehouse?.mode === 'edit' && (
                    <WarehouseEditForm
                        warehouse={selectedWarehouse}
                        onSuccess={handleEditSuccess}
                        onCancel={() => setSelectedWarehouse(null)}
                    />
                )}
            </Modal>

            {/* Delete Confirmation */}
            <ConfirmDialog
                isOpen={Boolean(warehouseToDelete)}
                title="Delete Warehouse"
                message={`Are you sure you want to delete "${warehouseToDelete?.name}"? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={handleDelete}
                onCancel={() => setWarehouseToDelete(null)}
            />
        </div>
    );
}

export default Warehouses;
