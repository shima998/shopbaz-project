import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    filteredItems: [],
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'default',
    priceRange: { min: 0, max: 50000000 },
    currentPage: 1,
    itemsPerPage: 12,
    loading: false,
    error: null,
  },
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    applyFilters: (state) => {
      let filtered = [...state.items];
      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === state.selectedCategory);
      }
      if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      filtered = filtered.filter(p =>
        p.price >= state.priceRange.min && p.price <= state.priceRange.max
      );
      switch (state.sortBy) {
        case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
        case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
        case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
        case 'newest': filtered.sort((a, b) => b.id - a.id); break;
        default: break;
      }
      state.filteredItems = filtered;
    },
  },
});

export const {
  setProducts, setCategory, setSearchQuery, setSortBy,
  setPriceRange, setCurrentPage, setLoading, setError, applyFilters,
} = productSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectFilteredProducts = (state) => state.products.filteredItems;
export const selectProductById = (id) => (state) =>
  state.products.items.find(p => p.id === Number(id));
export const selectFeaturedProducts = (state) =>
  state.products.items.filter(p => p.featured);
export const selectCategories = (state) => {
  const cats = [...new Set(state.products.items.map(p => p.category))];
  return ['all', ...cats];
};
export const selectProductState = (state) => state.products;

export default productSlice.reducer;
