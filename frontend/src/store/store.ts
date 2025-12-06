import { itemApi } from "@/api/itemApi";
import { orderApi } from "@/api/orderApi";
import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../auth/authSlice";
import { authApi } from "@/auth/authApi";
import { customerApi } from "@/api/customerApi";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    [itemApi.reducerPath]: itemApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [customerApi.reducerPath]: customerApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      itemApi.middleware,
      orderApi.middleware,
      customerApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
