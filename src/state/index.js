import { configureStore } from "@reduxjs/toolkit";
import postReducer from "./postSlice";
import authSlice from "./authSlices";

const store = configureStore({
  reducer: {
    posts: postReducer,
    auth: authSlice,
  },
});

export default store;
