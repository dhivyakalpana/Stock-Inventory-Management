
import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    Package,
    IndianRupee,
    TrendingUp,
    Boxes
} from 'lucide-react';

import {
    fetchInventoryReport,
    fetchSalesReport
} from '../redux/reportSlice';

import PageHeader from '../components/common/PageHeader';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import ExportButton from '../components/common/ExportButton';

import ReportSummaryCard from '../components/reports/ReportSummaryCard';
import ReportChart from '../components/reports/ReportChart';

import {
    formatCurrency,
    formatNumber
} from '../utils/formatters';

function Reports() {
    const dispatch = useDispatch();

    const {
        inventoryReport,
        salesReport,
        loading,
        error
    } = useSelector((state) => state.reports);

    useEffect(() => {
        dispatch(fetchInventoryReport());
        dispatch(fetchSalesReport());
    }, [dispatch]);

    const inventoryItems = useMemo(() => {
        if (Array.isArray(inventoryReport)) {
            return inventoryReport;
        }

        return inventoryReport?.items || [];
    }, [inventoryReport]);

    const salesItems = useMemo(() => {
        if (Array.isArray(salesReport)) {
            return salesReport;
        }

        return salesReport?.items || [];
    }, [salesReport]);

    const totalStock = inventoryItems.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const inventoryValue = inventoryItems.reduce(
        (total, item) =>
            total +
            Number(item.quantity || 0) *
            Number(item.unitPrice || item.price || 0),
        0
    );

    const totalSales = salesItems.reduce(
        (total, item) =>
            total + Number(item.totalSales || item.sales || 0),
        0
    );

    const totalSalesRecords = salesItems.length;

    const inventoryChartData = inventoryItems.map((item) => ({
        name: item.category || item.productName || item.sku || 'Product',
        value: Number(item.quantity || 0)
    }));

    const salesChartData = salesItems.map((item) => ({
        name: item.month || item.period || item.orderDate || 'Period',
        value: Number(item.totalSales || item.sales || 0)
    }));

    const handleRetry = () => {
        dispatch(fetchInventoryReport());
        dispatch(fetchSalesReport());
    };

    if (loading && !inventoryReport && !salesReport) {
        return <LoadingSpinner message="Loading reports..." />;
    }

    return (
        <div className="page-container">
            <PageHeader
                title="Reports & Analytics"
                description="Monitor inventory performance and sales statistics."
            />

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={handleRetry}
                />
            )}

            <div className="row g-3 mb-4">
                <div className="col-xl-3 col-md-6">
                    <ReportSummaryCard
                        title="Total Stock"
                        value={formatNumber(totalStock)}
                        description="Available inventory quantity"
                        icon={Package}
                        color="primary"
                    />
                </div>

                <div className="col-xl-3 col-md-6">
                    <ReportSummaryCard
                        title="Inventory Value"
                        value={formatCurrency(inventoryValue)}
                        description="Estimated inventory value"
                        icon={IndianRupee}
                        color="success"
                    />
                </div>

                <div className="col-xl-3 col-md-6">
                    <ReportSummaryCard
                        title="Total Sales"
                        value={formatCurrency(totalSales)}
                        description="Sales value in retrieved report"
                        icon={TrendingUp}
                        color="warning"
                    />
                </div>

                <div className="col-xl-3 col-md-6">
                    <ReportSummaryCard
                        title="Sales Records"
                        value={formatNumber(totalSalesRecords)}
                        description="Records returned by sales report"
                        icon={Boxes}
                        color="danger"
                    />
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-lg-6">
                    <ReportChart
                        title="Inventory by Product"
                        data={inventoryChartData}
                        type="bar"
                        dataKey="value"
                        nameKey="name"
                    />
                </div>

                <div className="col-lg-6">
                    <ReportChart
                        title="Sales Trend"
                        data={salesChartData}
                        type="line"
                        dataKey="value"
                        nameKey="name"
                    />
                </div>
            </div>

            <div className="row g-3">
                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Inventory Report</h5>

                            <ExportButton
                                data={inventoryItems}
                                filename="inventory-report.csv"
                            />
                        </div>

                        <p className="text-muted small mb-0">
                            Export the inventory records returned by the reporting API.
                        </p>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="card border-0 shadow-sm p-3 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Sales Report</h5>

                            <ExportButton
                                data={salesItems}
                                filename="sales-report.csv"
                            />
                        </div>

                        <p className="text-muted small mb-0">
                            Export the sales records returned by the reporting API.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;
