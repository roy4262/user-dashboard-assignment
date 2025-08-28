import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./usersSlice";

/**
 * Global Redux store configuration
 * - Add additional reducers under `reducer` as your app grows
 */
export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
});
