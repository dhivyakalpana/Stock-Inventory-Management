import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch all purchase orders
export const fetchPurchaseOrders = createAsyncThunk(
    'procurement/fetchPurchaseOrders',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/procurement/purchase-orders');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch purchase orders'
            );
        }
    }
);

// Fetch purchase order by ID
export const fetchPurchaseOrderById = createAsyncThunk(
    'procurement/fetchPurchaseOrderById',
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.get(
                `/api/procurement/purchase-orders/${id}`
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch purchase order'
            );
        }
    }
);

// Create purchase order
export const createPurchaseOrder = createAsyncThunk(
    'procurement/createPurchaseOrder',
    async (purchaseOrderData, { rejectWithValue }) => {
        try {
            const response = await api.post(
                '/api/procurement/purchase-orders',
                purchaseOrderData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create purchase order'
            );
        }
    }
);

// Update purchase order status
export const updatePurchaseOrderStatus = createAsyncThunk(
    'procurement/updatePurchaseOrderStatus',
    async ({ id, status }, { rejectWithValue }) => {
        try {
            const response = await api.patch(
                `/api/procurement/purchase-orders/${id}/status`,
                { status }
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to update purchase order'
            );
        }
    }
);

const procurementSlice = createSlice({
    name: 'procurement',

    initialState: {
        purchaseOrders: [],
        selectedPurchaseOrder: null,
        loading: false,
        error: null
    },

    reducers: {
        clearProcurementError: (state) => {
            state.error = null;
        },

        clearSelectedPurchaseOrder: (state) => {
            state.selectedPurchaseOrder = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // Fetch all purchase orders
            .addCase(fetchPurchaseOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.purchaseOrders = action.payload;
            })
            .addCase(fetchPurchaseOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Fetch purchase order by ID
            .addCase(fetchPurchaseOrderById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchPurchaseOrderById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedPurchaseOrder = action.payload;
            })
            .addCase(fetchPurchaseOrderById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create purchase order
            .addCase(createPurchaseOrder.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createPurchaseOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.purchaseOrders.push(action.payload);
            })
            .addCase(createPurchaseOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update purchase order status
            .addCase(updatePurchaseOrderStatus.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updatePurchaseOrderStatus.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedPurchaseOrder = action.payload;

                const index = state.purchaseOrders.findIndex(
                    (order) => order.id === action.payload.id
                );

                if (index !== -1) {
                    state.purchaseOrders[index] = action.payload;
                }
            })
            .addCase(updatePurchaseOrderStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const {
    clearProcurementError,
    clearSelectedPurchaseOrder
} = procurementSlice.actions;

export default procurementSlice.reducer;
