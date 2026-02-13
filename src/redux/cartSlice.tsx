import { createSlice } from "@reduxjs/toolkit";
import type{ PayloadAction } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity?: number; 
}

interface CartState {
  isLoading: boolean;
  data: Product[];
  isError: boolean;
}

const initialState: CartState = {
  isLoading: false,
  data: [],
  isError: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    fetchStart(state) {
      state.isLoading = true;
      state.isError = false;
    },
    fetchSuccess(state, action: PayloadAction<Product[]>) {
      state.isLoading = false;
      state.data = action.payload;
    },
    fetchFailure(state) {
      state.isLoading = false;
      state.isError = true;
    },
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.data.find((p) => p.id === action.payload.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        state.data.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.data = state.data.filter((product) => product.id !== action.payload);
    },
    clearCart(state) {
      state.data = [];
    },
     updateItemQuantity(state, action: PayloadAction<{ itemId: number; quantity: number }>) {
      const item = state.data.find((product) => product.id === action.payload.itemId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const { fetchStart, fetchSuccess, fetchFailure, addToCart, removeFromCart, clearCart, updateItemQuantity } = cartSlice.actions;
export default cartSlice.reducer;
