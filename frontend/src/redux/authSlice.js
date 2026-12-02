
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';

// User login
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post('/api/auth/login', credentials);

            const token =
                response.data.accessToken || response.data.token;

            if (token) {
                localStorage.setItem('accessToken', token);
            }

            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Login failed'
            );
        }
    }
);

// User registration
export const registerUser = createAsyncThunk(
    'auth/registerUser',
    async (userData, { rejectWithValue }) => {
        try {
            const response = await api.post('/api/auth/register', userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Registration failed'
            );
        }
    }
);

const authSlice = createSlice({
    name: 'auth',

    initialState: {
        user: null,
        token: localStorage.getItem('accessToken'),
        loading: false,
        error: null,
        isAuthenticated: Boolean(localStorage.getItem('accessToken'))
    },

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;

            localStorage.removeItem('accessToken');
        },

        clearAuthError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;

                state.user = action.payload.user || null;
                state.token =
                    action.payload.accessToken || action.payload.token || null;

                state.isAuthenticated = Boolean(state.token);
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
