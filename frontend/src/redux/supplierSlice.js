
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch all suppliers
export const fetchSuppliers = createAsyncThunk(
    'suppliers/fetchSuppliers',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/suppliers');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch suppliers'
            );
        }
    }
);

// Create supplier
export const createSupplier = createAsyncThunk(
    'suppliers/createSupplier',
    async (supplierData, { rejectWithValue }) => {
        try {
            const response = await api.post('/api/suppliers', supplierData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create supplier'
            );
        }
    }
);

// Update supplier
export const updateSupplier = createAsyncThunk(
    'suppliers/updateSupplier',
    async ({ id, supplierData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/api/suppliers/${id}`,
                supplierData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to update supplier'
            );
        }
    }
);

// Delete supplier
export const deleteSupplier = createAsyncThunk(
    'suppliers/deleteSupplier',
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/api/suppliers/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to delete supplier'
            );
        }
    }
);

const supplierSlice = createSlice({
    name: 'suppliers',

    initialState: {
        suppliers: [],
        loading: false,
        error: null
    },

    reducers: {
        clearSupplierError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // Fetch suppliers
            .addCase(fetchSuppliers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSuppliers.fulfilled, (state, action) => {
                state.loading = false;
                state.suppliers = action.payload;
            })
            .addCase(fetchSuppliers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create supplier
            .addCase(createSupplier.fulfilled, (state, action) => {
                state.loading = false;
                state.suppliers.push(action.payload);
            })
            .addCase(createSupplier.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createSupplier.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update supplier
            .addCase(updateSupplier.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.suppliers.findIndex(
                    (supplier) => supplier.id === action.payload.id
                );

                if (index !== -1) {
                    state.suppliers[index] = action.payload;
                }
            })
            .addCase(updateSupplier.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateSupplier.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete supplier
            .addCase(deleteSupplier.fulfilled, (state, action) => {
                state.loading = false;
                state.suppliers = state.suppliers.filter(
                    (supplier) => supplier.id !== action.payload
                );
            })
            .addCase(deleteSupplier.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteSupplier.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearSupplierError } = supplierSlice.actions;

export default supplierSlice.reducer;
