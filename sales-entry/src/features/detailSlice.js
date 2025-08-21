import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const detailSlice = createSlice({
  name: "detail",
  initialState,
  reducers: {
    addRow: (state, action) => { state.push(action.payload) },
    updateRow: (state, action) => {
      const { index, data } = action.payload;
      state[index] = { ...state[index], ...data };
    },
    deleteRow: (state, action) => {
      return state.filter((_, i) => i !== action.payload);
    },
    resetDetails: () => initialState
  }
});

export const { addRow, updateRow, deleteRow, resetDetails } = detailSlice.actions;
export default detailSlice.reducer;
