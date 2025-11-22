import { configureStore } from "@reduxjs/toolkit";
import itemSlice from "./itemSlice";
import fetchSlice from "./fetchSlice";
import bagSlice from "./bagSlice";

const itemStore = configureStore({
  reducer: { item: itemSlice, fetch_data: fetchSlice, bag_slice: bagSlice },
});
export default itemStore;
