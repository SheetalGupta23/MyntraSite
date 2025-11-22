import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
  name: "bag_slice",
  initialState: [],
  reducers: {
    add_to_bag: (state, action) => {
      state.push(action.payload);
    },
    remove_from_bag: (state, action) => {
      return state.filter((itemId) => itemId !== action.payload);
    },
  },
});
export default bagSlice.reducer;
export const bagAction = bagSlice.actions;
