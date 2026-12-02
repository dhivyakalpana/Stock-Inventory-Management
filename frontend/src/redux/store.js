
import { configureStore } from '@reduxjs/toolkit';

import productReducer from './productSlice';
import authReducer from './authSlice';
import inventoryReducer from './inventorySlice';
import supplierReducer from './supplierSlice';
import orderReducer from './orderSlice';
import warehouseReducer from './warehouseSlice';
import reportReducer from './reportSlice';
import procurementReducer from './procurementSlice';
import notificationReducer from './notificationSlice';

export const store = configureStore({
    reducer: {
        products: productReducer,
        auth: authReducer,
        inventory: inventoryReducer,
        suppliers: supplierReducer,
        orders: orderReducer,
        warehouses: warehouseReducer,
        reports: reportReducer,
        procurement: procurementReducer,
        notifications: notificationReducer
    }
});
