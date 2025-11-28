import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Unit: [],
};

//internally using immer lib (can create mutable state)
export const unitSlice = createSlice({
  name: "unitData",
  initialState,
  reducers: {
    updateAllUnits: (state, action) => {
      state.Unit = action.payload;
    },
  },
});

// this is for dispatch
export const { updateAllUnits } = unitSlice.actions;

// this is for configureStore
export default unitSlice.reducer;
