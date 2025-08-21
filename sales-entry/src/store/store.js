import { configureStore } from "@reduxjs/toolkit";
import headerReducer from "../features/headerSlice";
import detailReducer from "../features/detailSlice";
import itemReducer from "../features/itemSlice";

export const store = configureStore({
  reducer: {
    header: headerReducer,
    detail: detailReducer,
    items: itemReducer,
  },
});
