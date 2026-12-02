
import React, { useMemo } from 'react';
import {
    Package,
    CheckCircle,
    AlertTriangle,
    XCircle
} from 'lucide-react';
import './ProductStats.css';


function ProductStats({ products = [] }) {
    const stats = useMemo(() => {
        const totalProducts = products.length;

        const inStock = products.filter((product) => {
            const quantity = Number(product.quantity || 0);
            const reorderLevel = Number(product.reorderLevel || 0);

            return quantity > reorderLevel;
        }).length;

        const lowStock = products.filter((product) => {
            const quantity = Number(product.quantity || 0);
            const reorderLevel = Number(product.reorderLevel || 0);

            return quantity > 0 && quantity <= reorderLevel;
        }).length;

        const outOfStock = products.filter(
            (product) => Number(product.quantity || 0) === 0
        ).length;

        return {
            totalProducts,
            inStock,
            lowStock,
            outOfStock
        };
    }, [products]);

    const statCards = [
        {
            title: 'Total Products',
            value: stats.totalProducts,
            icon: Package,
            color: 'primary'
        },
        {
            title: 'In Stock',
            value: stats.inStock,
            icon: CheckCircle,
            color: 'success'
        },
        {
            title: 'Low Stock',
            value: stats.lowStock,
            icon: AlertTriangle,
            color: 'warning'
        },
        {
            title: 'Out of Stock',
            value: stats.outOfStock,
            icon: XCircle,
            color: 'danger'
        }
    ];

    return (
        <div className="row g-3 mb-4">
            {statCards.map((card) => {
                const Icon = card.icon;

                return (
                    <div className="col-12 col-sm-6 col-xl-3" key={card.title}>
                        <div className={`product-stat-card product-stat-${card.color}`}>
                            <div className="product-stat-content">
                <span className="product-stat-title">
                  {card.title}
                </span>

                                <h3 className="product-stat-value">
                                    {card.value}
                                </h3>
                            </div>

                            <div className="product-stat-icon">
                                <Icon size={24} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default ProductStats;
