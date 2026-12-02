
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api } from '../api';

// Fetch all products
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get('/api/products');
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to fetch products'
            );
        }
    }
);

// Create product
export const createProduct = createAsyncThunk(
    'products/createProduct',
    async (productData, { rejectWithValue }) => {
        try {
            const response = await api.post('/api/products', productData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to create product'
            );
        }
    }
);

// Update product
export const updateProduct = createAsyncThunk(
    'products/updateProduct',
    async ({ productId, productData }, { rejectWithValue }) => {
        try {
            const response = await api.put(
                `/api/products/${productId}`,
                productData
            );

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to update product'
            );
        }
    }
);

// Delete product
export const deleteProduct = createAsyncThunk(
    'products/deleteProduct',
    async (productId, { rejectWithValue }) => {
        try {
            await api.delete(`/api/products/${productId}`);
            return productId;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to delete product'
            );
        }
    }
);

const productSlice = createSlice({
    name: 'products',

    initialState: {
        products: [],
        loading: false,
        error: null
    },

    reducers: {
        clearProductError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // Fetch products
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;

                state.products = Array.isArray(action.payload)
                    ? action.payload
                    : action.payload?.content || action.payload?.products || [];
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Create product
            .addCase(createProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createProduct.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload) {
                    state.products.unshift(action.payload);
                }
            })
            .addCase(createProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Update product
            .addCase(updateProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.loading = false;

                const updatedProduct = action.payload;
                const updatedId = updatedProduct?.id;

                const index = state.products.findIndex(
                    (product) => product.id === updatedId
                );

                if (index !== -1) {
                    state.products[index] = updatedProduct;
                }
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Delete product
            .addCase(deleteProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.loading = false;

                state.products = state.products.filter(
                    (product) => product.id !== action.payload
                );
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { clearProductError } = productSlice.actions;

export default productSlice.reducer;
