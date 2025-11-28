import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Lecture: [],
};

//internally using immer lib (can create mutable state)
export const lectureSlice = createSlice({
  name: "lectureData",
  initialState,
  reducers: {
    updateAllLecture: (state, action) => {
      state.Lecture = action.payload;
    },
  },
});

// this is for dispatch
export const { updateAllLecture } = lectureSlice.actions;

// this is for configureStore
export default lectureSlice.reducer;
