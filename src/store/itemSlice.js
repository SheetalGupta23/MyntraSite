import { createSlice } from "@reduxjs/toolkit";

const itemSlice = createSlice({
  name: "item",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      return action.payload;
    },
  },
});

export const itemAction = itemSlice.actions;
export default itemSlice.reducer;
