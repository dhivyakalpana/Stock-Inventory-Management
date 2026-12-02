import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertTriangle, Package } from 'lucide-react';

import { fetchProducts } from '../../redux/productSlice';
import { fetchInventory } from '../../redux/inventorySlice';
import { fetchSuppliers } from '../../redux/supplierSlice';
import { fetchOrders } from '../../redux/orderSlice';
import { fetchWarehouses } from '../../redux/warehouseSlice';

import PageHeader from '../common/PageHeader';
import LoadingSpinner from '../common/LoadingSpinner';
import ErrorMessage from '../common/ErrorMessage';
import StatusBadge from '../common/StatusBadge';

import DashboardSummary from './DashboardSummary';
import DashboardChart from './DashboardChart';

import { formatNumber } from '../../utils/formatters';

function Dashboard() {
    const dispatch = useDispatch();

    const productsState = useSelector((state) => state.products);
    const inventoryState = useSelector((state) => state.inventory);
    const suppliersState = useSelector((state) => state.suppliers);
    const ordersState = useSelector((state) => state.orders);
    const warehousesState = useSelector((state) => state.warehouses);

    const products = productsState.products || [];
    const inventory = inventoryState.items || [];
    const suppliers = suppliersState.suppliers || [];
    const orders = ordersState.orders || [];
    const warehouses = warehousesState.warehouses || [];

    useEffect(() => {
        dispatch(fetchProducts());
        dispatch(fetchInventory());
        dispatch(fetchSuppliers());
        dispatch(fetchOrders());
        dispatch(fetchWarehouses());
    }, [dispatch]);

    const totalStock = inventory.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const lowStockProducts = useMemo(() => {
        return products.filter((product) => {
            const quantity = Number(product.quantity || 0);
            const reorderLevel = Number(product.reorderLevel ?? 10);

            return quantity > 0 && quantity <= reorderLevel;
        });
    }, [products]);

    const outOfStockProducts = useMemo(() => {
        return products.filter(
            (product) => Number(product.quantity || 0) === 0
        );
    }, [products]);

    const inventoryChartData = useMemo(() => {
        return products.slice(0, 8).map((product) => ({
            name: product.name || product.sku || 'Product',
            value: Number(product.quantity || 0)
        }));
    }, [products]);

    const loading =
        productsState.loading ||
        inventoryState.loading ||
        suppliersState.loading ||
        ordersState.loading ||
        warehousesState.loading;

    const error =
        productsState.error ||
        inventoryState.error ||
        suppliersState.error ||
        ordersState.error ||
        warehousesState.error;

    const handleRetry = () => {
        dispatch(fetchProducts());
        dispatch(fetchInventory());
        dispatch(fetchSuppliers());
        dispatch(fetchOrders());
        dispatch(fetchWarehouses());
    };

    if (loading && products.length === 0 && inventory.length === 0) {
        return <LoadingSpinner message="Loading dashboard..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Dashboard"
                description="Overview of your stock inventory and business operations."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={handleRetry}
                />
            )}

            <DashboardSummary
                totalProducts={formatNumber(products.length)}
                totalStock={formatNumber(totalStock)}
                totalSuppliers={formatNumber(suppliers.length)}
                totalOrders={formatNumber(orders.length)}
            />

            <div className="row g-3 mt-2">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <h5 className="mb-3">Inventory Overview</h5>

                        <DashboardChart
                            title=""
                            data={inventoryChartData}
                            dataKey="value"
                            xKey="name"
                        />
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <h5 className="mb-3">Warehouse Overview</h5>

                        <div className="d-flex justify-content-between align-items-center py-3 border-bottom">
                            <span className="text-muted">Total Warehouses</span>
                            <strong>{formatNumber(warehouses.length)}</strong>
                        </div>

                        <div className="d-flex justify-content-between align-items-center py-3">
                            <span className="text-muted">Total Suppliers</span>
                            <strong>{formatNumber(suppliers.length)}</strong>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3 mt-2">
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <AlertTriangle size={19} className="text-warning" />
                            <h5 className="mb-0">Low Stock Products</h5>
                        </div>

                        {lowStockProducts.length === 0 ? (
                            <p className="text-muted mb-0">
                                No low-stock products found.
                            </p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Quantity</th>
                                        <th>Status</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {lowStockProducts.slice(0, 5).map((product) => (
                                        <tr key={product.id}>
                                            <td>
                                                {product.name || product.sku || '-'}
                                            </td>

                                            <td>{product.quantity ?? 0}</td>

                                            <td>
                                                <StatusBadge status="LOW_STOCK" />
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <Package size={19} className="text-danger" />
                            <h5 className="mb-0">Out of Stock Products</h5>
                        </div>

                        {outOfStockProducts.length === 0 ? (
                            <p className="text-muted mb-0">
                                No out-of-stock products found.
                            </p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>SKU</th>
                                        <th>Status</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {outOfStockProducts.slice(0, 5).map((product) => (
                                        <tr key={product.id}>
                                            <td>{product.name || '-'}</td>
                                            <td>{product.sku || '-'}</td>
                                            <td>
                                                <StatusBadge status="OUT_OF_STOCK" />
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
