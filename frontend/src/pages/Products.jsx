
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus } from 'lucide-react';

import {
    fetchProducts,
    deleteProduct
} from '../redux/productSlice';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Pagination from '../components/common/Pagination';
import TableToolbar from '../components/common/TableToolbar';
import ExportButton from '../components/common/ExportButton';
import StatusBadge from '../components/common/StatusBadge';

import ProductForm from '../components/products/ProductForm';
import ProductDetails from '../components/products/ProductDetails';
import ProductEditForm from '../components/products/ProductEditForm';
import ProductFilters from '../components/products/ProductFilters';
import ProductStats from '../components/products/ProductStats';

import { DEFAULT_PAGE_SIZE } from '../utils/constants';

function Products() {
    const dispatch = useDispatch();

    const {
        products = [],
        loading,
        error
    } = useSelector((state) => state.products);

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(1);

    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [productToEdit, setProductToEdit] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const search = searchTerm.toLowerCase();

            const matchesSearch =
                String(product.name || '').toLowerCase().includes(search) ||
                String(product.sku || '').toLowerCase().includes(search) ||
                String(product.description || '').toLowerCase().includes(search);

            const quantity = Number(product.quantity ?? 0);
            const reorderLevel = Number(product.reorderLevel ?? 0);

            let matchesStatus = true;

            if (statusFilter === 'IN_STOCK') {
                matchesStatus = quantity > reorderLevel;
            } else if (statusFilter === 'LOW_STOCK') {
                matchesStatus = quantity > 0 && quantity <= reorderLevel;
            } else if (statusFilter === 'OUT_OF_STOCK') {
                matchesStatus = quantity <= 0;
            }

            return matchesSearch && matchesStatus;
        });
    }, [products, searchTerm, statusFilter]);

    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, statusFilter]);

    const totalPages = Math.ceil(
        filteredProducts.length / DEFAULT_PAGE_SIZE
    );

    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * DEFAULT_PAGE_SIZE,
        currentPage * DEFAULT_PAGE_SIZE
    );

    const handleDelete = async () => {
        if (!productToDelete) return;

        try {
            await dispatch(deleteProduct(productToDelete.id)).unwrap();
            setProductToDelete(null);
        } catch (err) {
            console.error('Failed to delete product:', err);
        }
    };

    const columns = [
        {
            key: 'sku',
            label: 'SKU'
        },
        {
            key: 'name',
            label: 'Product Name'
        },
        {
            key: 'price',
            label: 'Price',
            render: (product) =>
                `₹${Number(product.price || 0).toFixed(2)}`
        },
        {
            key: 'quantity',
            label: 'Quantity'
        },
        {
            key: 'status',
            label: 'Stock Status',
            render: (product) => {
                const quantity = Number(product.quantity ?? 0);
                const reorderLevel = Number(product.reorderLevel ?? 0);

                let status = 'IN_STOCK';

                if (quantity <= 0) {
                    status = 'OUT_OF_STOCK';
                } else if (quantity <= reorderLevel) {
                    status = 'LOW_STOCK';
                }

                return <StatusBadge status={status} />;
            }
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (product) => (
                <div className="d-flex gap-2">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => setSelectedProduct(product)}
                    >
                        View
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setProductToEdit(product)}
                    >
                        Edit
                    </button>

                    <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => setProductToDelete(product)}
                    >
                        Delete
                    </button>
                </div>
            )
        }
    ];

    return (
        <div className="products-page">
            <PageHeader
                title="Products"
                description="Manage your products and stock information."
                actionLabel="Add Product"
                actionIcon={Plus}
                onAction={() => setShowAddModal(true)}
            />

            <ProductStats products={products} />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => dispatch(fetchProducts())}
                />
            )}

            <div className="card mt-4">
                <div className="card-body">
                    <ProductFilters
                        statusFilter={statusFilter}
                        onStatusChange={setStatusFilter}
                        onClear={() => setStatusFilter('ALL')}
                    />

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
                        <TableToolbar
                            searchTerm={searchTerm}
                            onSearchChange={setSearchTerm}
                            totalItems={filteredProducts.length}
                            placeholder="Search by product name or SKU..."
                        />

                        <ExportButton
                            data={filteredProducts}
                            filename="products.csv"
                            label="Export Products"
                        />
                    </div>

                    {filteredProducts.length === 0 && !loading ? (
                        <EmptyState
                            title="No products found"
                            message="Try changing your search or filter, or add a new product."
                            actionLabel="Add Product"
                            onAction={() => setShowAddModal(true)}
                        />
                    ) : (
                        <>
                            <DataTable
                                columns={columns}
                                data={paginatedProducts}
                                loading={loading}
                                emptyMessage="No products available."
                            />

                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </>
                    )}
                </div>
            </div>

            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add New Product"
            >
                <ProductForm
                    onSuccess={() => {
                        setShowAddModal(false);
                        dispatch(fetchProducts());
                    }}
                />
            </Modal>

            <ProductDetails
                product={selectedProduct}
                isOpen={Boolean(selectedProduct)}
                onClose={() => setSelectedProduct(null)}
            />

            <Modal
                isOpen={Boolean(productToEdit)}
                onClose={() => setProductToEdit(null)}
                title="Edit Product"
            >
                {productToEdit && (
                    <ProductEditForm
                        product={productToEdit}
                        onSuccess={() => {
                            setProductToEdit(null);
                            dispatch(fetchProducts());
                        }}
                        onCancel={() => setProductToEdit(null)}
                    />
                )}
            </Modal>

            <ConfirmDialog
                isOpen={Boolean(productToDelete)}
                title="Delete Product"
                message={`Are you sure you want to delete "${productToDelete?.name}"?`}
                confirmText="Delete"
                cancelText="Cancel"
                danger
                onConfirm={handleDelete}
                onCancel={() => setProductToDelete(null)}
            />
        </div>
    );
}

export default Products;
