import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Admins: [],
};

//internally using immer lib (can create mutable state)
export const adminsSlice = createSlice({
  name: "AdminData",
  initialState,
  reducers: {
    updateAllAdmins: (state, action) => {
      state.Admins = action.payload;
    },
  },
});

// this is for dispatch
export const { updateAllAdmins } = adminsSlice.actions;

// this is for configureStore
export default adminsSlice.reducer;
