
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch dashboard summary
export const fetchDashboardSummary = createAsyncThunk(
    'reports/fetchDashboardSummary',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/reports/dashboard');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch dashboard summary'
            );
        }
    }
);

// Fetch inventory report
export const fetchInventoryReport = createAsyncThunk(
    'reports/fetchInventoryReport',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/reports/inventory');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch inventory report'
            );
        }
    }
);

// Fetch sales report
export const fetchSalesReport = createAsyncThunk(
    'reports/fetchSalesReport',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/reports/sales');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch sales report'
            );
        }
    }
);

const reportSlice = createSlice({
    name: 'reports',

    initialState: {
        dashboard: null,
        inventoryReport: null,
        salesReport: null,
        loading: false,
        error: null
    },

    reducers: {
        clearReportError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // Dashboard summary
            .addCase(fetchDashboardSummary.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchDashboardSummary.fulfilled, (state, action) => {
                state.loading = false;
                state.dashboard = action.payload;
            })
            .addCase(fetchDashboardSummary.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Inventory report
            .addCase(fetchInventoryReport.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInventoryReport.fulfilled, (state, action) => {
                state.loading = false;
                state.inventoryReport = action.payload;
            })
            .addCase(fetchInventoryReport.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Sales report
            .addCase(fetchSalesReport.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSalesReport.fulfilled, (state, action) => {
                state.loading = false;
                state.salesReport = action.payload;
            })
            .addCase(fetchSalesReport.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearReportError } = reportSlice.actions;

export default reportSlice.reducer;
