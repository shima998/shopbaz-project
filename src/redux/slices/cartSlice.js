import { createSlice } from '@reduxjs/toolkit';

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem('shopbaz_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCartFromStorage(),
    isOpen: false,
  },
  reducers: {
    addToCart: (state, action) => {
      const { id, color, quantity = 1 } = action.payload;
      const key = color ? `${id}-${color}` : `${id}`;
      const existing = state.items.find(item => item.key === key);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ ...action.payload, key, quantity });
      }
      localStorage.setItem('shopbaz_cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.key !== action.payload);
      localStorage.setItem('shopbaz_cart', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { key, quantity } = action.payload;
      const item = state.items.find(item => item.key === key);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      localStorage.setItem('shopbaz_cart', JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('shopbaz_cart');
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  addToCart, removeFromCart, updateQuantity,
  clearCart, toggleCart, openCart, closeCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state) => state.cart.items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
export const selectCartIsOpen = (state) => state.cart.isOpen;

export default cartSlice.reducer;
