import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PRODUCTS_DATA, CATEGORIES_DATA } from '../data/products';

// ─── Async Thunks ────────────────────────────────────────────

export const getProducts = createAsyncThunk(
  'products/getAll',
  async (_, { rejectWithValue }) => {
    try {
      // Using local data for FirstStop inventory
      return PRODUCTS_DATA;
    } catch (error) {
      return rejectWithValue('Failed to load local products');
    }
  }
);

export const getProductById = createAsyncThunk(
  'products/getById',
  async (id, { rejectWithValue }) => {
    try {
      const product = PRODUCTS_DATA.find((p) => p.id === parseInt(id));
      if (!product) throw new Error('Product not found');
      return product;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch product');
    }
  }
);

export const getCategories = createAsyncThunk(
  'products/getCategories',
  async (_, { rejectWithValue }) => {
    try {
      // Using local categories for FirstStop
      return CATEGORIES_DATA;
    } catch (error) {
      return rejectWithValue('Failed to load categories');
    }
  }
);

export const getProductsByCategory = createAsyncThunk(
  'products/getByCategory',
  async (category, { rejectWithValue }) => {
    try {
      if (!category || category === 'all') return PRODUCTS_DATA;
      return PRODUCTS_DATA.filter((p) => p.category === category);
    } catch (error) {
      return rejectWithValue('Failed to filter products');
    }
  }
);

// ─── Slice ───────────────────────────────────────────────────

const initialState = {
  items: [],
  filteredItems: [],
  categories: [],
  selectedProduct: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  detailStatus: 'idle',
  error: null,
  selectedCategory: null,
  searchQuery: '',
  filters: {
    brands: [],
    priceRange: [0, 10000],
    rating: 0,
  },
  sortBy: 'newest', // 'newest', 'priceLow', 'priceHigh', 'rating'
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredItems = applyAllFilters(state);
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredItems = applyAllFilters(state);
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredItems = applyAllFilters(state);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      state.filteredItems = applyAllFilters(state);
    },
    clearFilters: (state) => {
      state.filters = {
        brands: [],
        priceRange: [0, 10000],
        rating: 0,
      };
      state.selectedCategory = null;
      state.searchQuery = '';
      state.sortBy = 'newest';
      state.filteredItems = applyAllFilters(state);
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // ── Fetch All Products ──
      .addCase(getProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.filteredItems = applyAllFilters(state, action.payload);
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // ── Fetch Product By Id ──
      .addCase(getProductById.pending, (state) => {
        state.detailStatus = 'loading';
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedProduct = action.payload;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.error = action.payload;
      })
      // ── Fetch Categories ──
      .addCase(getCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

// ─── Helpers ──────────────────────────────────────────────────

function applyAllFilters(state, items = state.items) {
  if (!items || !Array.isArray(items)) return [];
  
  let result = [...items];

  // 1. Category Filter
  if (state.selectedCategory) {
    result = result.filter((item) => item.category === state.selectedCategory);
  }

  // 2. Search Filter
  if (state.searchQuery) {
    const lower = state.searchQuery.toLowerCase();
    result = result.filter(
      (item) =>
        (item.title && item.title.toLowerCase().includes(lower)) ||
        (item.brand && item.brand.toLowerCase().includes(lower)) ||
        (item.description && item.description.toLowerCase().includes(lower))
    );
  }

  // 3. Brand Filter
  if (state.filters && state.filters.brands && state.filters.brands.length > 0) {
    result = result.filter((item) => state.filters.brands.includes(item.brand));
  }

  // 4. Price Filter
  if (state.filters && state.filters.priceRange) {
    result = result.filter(
      (item) => item.price >= state.filters.priceRange[0] && item.price <= state.filters.priceRange[1]
    );
  }

  // 5. Rating Filter
  if (state.filters && state.filters.rating > 0) {
    result = result.filter((item) => item.rating && item.rating.rate >= state.filters.rating);
  }

  // 6. Sorting
  if (state.sortBy) {
    switch (state.sortBy) {
      case 'priceLow':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => b.id - a.id);
        break;
    }
  }

  return result;
}

export const { 
  setSelectedCategory, 
  setSearchQuery, 
  setFilters, 
  setSortBy, 
  clearFilters, 
  clearSelectedProduct 
} = productsSlice.actions;

export default productsSlice.reducer;
