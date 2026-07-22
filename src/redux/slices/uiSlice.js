import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isMobileMenuOpen: false,
    isFilterOpen: false,
    notification: null,
    toast: null,
  },
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleFilter: (state) => {
      state.isFilterOpen = !state.isFilterOpen;
    },
    setNotification: (state, action) => {
      state.notification = action.payload;
    },
    clearNotification: (state) => {
      state.notification = null;
    },
    showToast: (state, action) => {
      state.toast = action.payload;
    },
    hideToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  toggleMobileMenu, closeMobileMenu, toggleFilter,
  setNotification, clearNotification, showToast, hideToast,
} = uiSlice.actions;

export const selectIsMobileMenuOpen = (state) => state.ui.isMobileMenuOpen;
export const selectIsFilterOpen = (state) => state.ui.isFilterOpen;
export const selectNotification = (state) => state.ui.notification;
export const selectToast = (state) => state.ui.toast;

export default uiSlice.reducer;
