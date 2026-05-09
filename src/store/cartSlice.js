import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ─── Async Thunks ────────────────────────────────────────────

// Simulating a backend call for promo code validation
export const validatePromoCode = createAsyncThunk(
  'cart/validatePromo',
  async (code, { rejectWithValue }) => {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const upperCode = code.toUpperCase();
      
      // Mock validation logic
      if (upperCode === 'FIRSTSTOP') {
        return { code: upperCode, discountPercent: 20 }; // 20% off
      } else if (upperCode === 'SAVE50') {
        return { code: upperCode, discountPercent: 50 }; // 50% off
      } else if (upperCode === 'WELCOME') {
        return { code: upperCode, discountAmount: 100 }; // 100 QAR off
      } else {
        throw new Error('Invalid promo code');
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [], // [{ product: {...}, quantity: 1 }]
  totalAmount: 0,
  totalItems: 0,
  promoCode: null, // { code, discountPercent, discountAmount }
  discountAmount: 0,
  promoStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  promoError: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingIndex >= 0) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }

      recalculateTotals(state);
    },

    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(
        (item) => item.product.id !== productId
      );
      recalculateTotals(state);
    },

    incrementQty: (state, action) => {
      const productId = action.payload;
      const item = state.items.find((i) => i.product.id === productId);
      if (item) {
        item.quantity += 1;
      }
      recalculateTotals(state);
    },

    decrementQty: (state, action) => {
      const productId = action.payload;
      const item = state.items.find((i) => i.product.id === productId);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(
            (i) => i.product.id !== productId
          );
        }
      }
      recalculateTotals(state);
    },

    removePromoCode: (state) => {
      state.promoCode = null;
      state.discountAmount = 0;
      state.promoStatus = 'idle';
      state.promoError = null;
      recalculateTotals(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalAmount = 0;
      state.totalItems = 0;
      state.promoCode = null;
      state.discountAmount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase('auth/logout', (state) => {
        state.items = [];
        state.totalAmount = 0;
        state.totalItems = 0;
        state.promoCode = null;
        state.discountAmount = 0;
      })
      .addCase(validatePromoCode.pending, (state) => {
        state.promoStatus = 'loading';
        state.promoError = null;
      })
      .addCase(validatePromoCode.fulfilled, (state, action) => {
        state.promoStatus = 'succeeded';
        state.promoCode = action.payload;
        recalculateTotals(state);
      })
      .addCase(validatePromoCode.rejected, (state, action) => {
        state.promoStatus = 'failed';
        state.promoError = action.payload;
      });
  },
});

// ─── Helper ──────────────────────────────────────────────────

function recalculateTotals(state) {
  state.totalItems = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Apply Promo Discount
  let discount = 0;
  if (state.promoCode) {
    if (state.promoCode.discountPercent) {
      discount = (subtotal * state.promoCode.discountPercent) / 100;
    } else if (state.promoCode.discountAmount) {
      discount = Math.min(subtotal, state.promoCode.discountAmount);
    }
  }

  state.discountAmount = discount;
  state.totalAmount = Math.max(0, subtotal - discount);
}

export const { 
  addToCart, 
  removeFromCart, 
  incrementQty, 
  decrementQty, 
  clearCart,
  removePromoCode 
} = cartSlice.actions;

export default cartSlice.reducer;
