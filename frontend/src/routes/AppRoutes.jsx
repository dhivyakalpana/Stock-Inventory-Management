
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';

import Dashboard from '../components/dashboard/Dashboard';

import Products from '../pages/Products';
import Inventory from '../pages/Inventory';
import StockMovements from '../pages/StockMovements';
import Suppliers from '../pages/Suppliers';
import Orders from '../pages/Orders';
import Warehouses from '../pages/Warehouses';
import Procurement from '../pages/Procurement';
import Reports from '../pages/Reports';
import Notifications from '../pages/Notifications';
import Settings from '../pages/Settings';

import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

function AppRoutes() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Dashboard />} />

                    <Route path="/products" element={<Products />} />
                    <Route path="/inventory" element={<Inventory />} />
                    <Route path="/stock-movements" element={<StockMovements />} />

                    <Route path="/suppliers" element={<Suppliers />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/warehouses" element={<Warehouses />} />

                    <Route path="/procurement" element={<Procurement />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Route>

            {/* 404 page */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;
