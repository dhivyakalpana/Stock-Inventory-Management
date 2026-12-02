
import React from 'react';
import './DashboardSummary.css';
import {
    Package,
    Boxes,
    Truck,
    ShoppingCart
} from 'lucide-react';

import StatCard from './StatCard';

function DashboardSummary({
                              totalProducts = 0,
                              totalStock = 0,
                              totalSuppliers = 0,
                              totalOrders = 0
                          }) {
    const summaryCards = [
        {
            title: 'Total Products',
            value: totalProducts,
            description: 'Products registered',
            icon: Package,
            color: 'primary'
        },
        {
            title: 'Total Stock',
            value: totalStock,
            description: 'Available stock quantity',
            icon: Boxes,
            color: 'success'
        },
        {
            title: 'Total Suppliers',
            value: totalSuppliers,
            description: 'Registered suppliers',
            icon: Truck,
            color: 'warning'
        },
        {
            title: 'Total Orders',
            value: totalOrders,
            description: 'Orders received',
            icon: ShoppingCart,
            color: 'danger'
        }
    ];

    return (
        <div className="row g-3">
            {summaryCards.map((card) => (
                <div className="col-xl-3 col-md-6" key={card.title}>
                    <StatCard
                        title={card.title}
                        value={card.value}
                        description={card.description}
                        icon={card.icon}
                        color={card.color}
                    />
                </div>
            ))}
        </div>
    );
}

export default DashboardSummary;
