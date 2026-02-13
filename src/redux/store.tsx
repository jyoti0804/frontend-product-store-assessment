import {configureStore} from '@reduxjs/toolkit';
import cartReducer from "./cartSlice"

const store = configureStore({
    reducer: {
        cart:cartReducer,
    },
});

export default store;
// RootState type for useSelector
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 
  