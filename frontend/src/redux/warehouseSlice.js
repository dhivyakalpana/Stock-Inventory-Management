
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch all warehouses
export const fetchWarehouses = createAsyncThunk(
    'warehouses/fetchWarehouses',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/warehouses');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch warehouses'
            );
        }
    }
);

// Create warehouse
export const createWarehouse = createAsyncThunk(
    'warehouses/createWarehouse',
    async (warehouseData, { rejectWithValue }) => {
        try {
            const response = await api.post('/api/warehouses', warehouseData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create warehouse'
            );
        }
    }
);

// Update warehouse
export const updateWarehouse = createAsyncThunk(
    'warehouses/updateWarehouse',
    async ({ id, warehouseData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/api/warehouses/${id}`,
                warehouseData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to update warehouse'
            );
        }
    }
);

// Delete warehouse
export const deleteWarehouse = createAsyncThunk(
    'warehouses/deleteWarehouse',
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/api/warehouses/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to delete warehouse'
            );
        }
    }
);

const warehouseSlice = createSlice({
    name: 'warehouses',

    initialState: {
        warehouses: [],
        loading: false,
        error: null
    },

    reducers: {
        clearWarehouseError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // Fetch warehouses
            .addCase(fetchWarehouses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWarehouses.fulfilled, (state, action) => {
                state.loading = false;
                state.warehouses = action.payload;
            })
            .addCase(fetchWarehouses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create warehouse
            .addCase(createWarehouse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createWarehouse.fulfilled, (state, action) => {
                state.loading = false;
                state.warehouses.push(action.payload);
            })
            .addCase(createWarehouse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update warehouse
            .addCase(updateWarehouse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateWarehouse.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.warehouses.findIndex(
                    (warehouse) => warehouse.id === action.payload.id
                );

                if (index !== -1) {
                    state.warehouses[index] = action.payload;
                }
            })
            .addCase(updateWarehouse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete warehouse
            .addCase(deleteWarehouse.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteWarehouse.fulfilled, (state, action) => {
                state.loading = false;
                state.warehouses = state.warehouses.filter(
                    (warehouse) => warehouse.id !== action.payload
                );
            })
            .addCase(deleteWarehouse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearWarehouseError } = warehouseSlice.actions;

export default warehouseSlice.reducer;
