import { createSlice } from "@reduxjs/toolkit";

const toysSlice = createSlice({
  name: "toys",
  initialState: ["car", "bike", "bicycle"],
  reducers: {
    addToy: (state, action) => {
      state.push(action.payload);
    },
    removeToy: (state, action) => {
      return state.filter(toy => toy !== action.payload);
    },
  },
});

export const { addToy, removeToy } = toysSlice.actions;
export default toysSlice.reducer;
