import { createSlice } from "@reduxjs/toolkit";

const fetchSlice = createSlice({
  name: "fetch_data",
  initialState: {
    fetchDone: false,
    fetchingData: false,
  },
  reducers: {
    fetchingDone: (state, action) => {
      state.fetchDone = true;
    },

    fetchFinished: (state, action) => {
      state.fetchFinished = true;
      state.fetchDone = false;
    },
  },
});
export default fetchSlice.reducer;
export const fetchAction = fetchSlice.actions;
