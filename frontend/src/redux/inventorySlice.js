
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch inventory
export const fetchInventory = createAsyncThunk(
    'inventory/fetchInventory',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/inventory');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch inventory'
            );
        }
    }
);

// Fetch stock movements
export const fetchStockMovements = createAsyncThunk(
    'inventory/fetchStockMovements',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/inventory/movements');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch stock movements'
            );
        }
    }
);

const inventorySlice = createSlice({
    name: 'inventory',

    initialState: {
        items: [],
        movements: [],
        loading: false,
        error: null
    },

    reducers: {
        clearInventoryError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // Inventory
            .addCase(fetchInventory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchInventory.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchInventory.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Stock movements
            .addCase(fetchStockMovements.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchStockMovements.fulfilled, (state, action) => {
                state.loading = false;
                state.movements = action.payload;
            })
            .addCase(fetchStockMovements.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearInventoryError } = inventorySlice.actions;

export default inventorySlice.reducer;
