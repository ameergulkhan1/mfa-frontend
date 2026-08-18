import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../api/services/authService';

// Async thunks
export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await authService.register(userData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const loginWithPin = createAsyncThunk(
  'auth/loginWithPin',
  async ({ userId, pin }, { rejectWithValue }) => {
    try {
      const response = await authService.verifyPin(userId, pin);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const requestPin = createAsyncThunk(
  'auth/requestPin',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await authService.requestPin(userId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  user: authService.getCurrentUser(),
  isAuthenticated: authService.isAuthenticated(),
  isLoading: false,
  error: null,
  pinRequested: false,
  pinExpiry: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.pinRequested = false;
      authService.logout();
    },
    clearError: (state) => {
      state.error = null;
    },
    resetPinState: (state) => {
      state.pinRequested = false;
      state.pinExpiry = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Request PIN
      .addCase(requestPin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(requestPin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.pinRequested = true;
        state.pinExpiry = action.payload.expiry_seconds;
      })
      .addCase(requestPin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login with PIN
      .addCase(loginWithPin.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithPin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = { id: action.payload.user_id };
        state.pinRequested = false;
        localStorage.setItem('user', JSON.stringify(state.user));
      })
      .addCase(loginWithPin.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setUser, logout, clearError, resetPinState } = authSlice.actions;
export default authSlice.reducer;