import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  vr_no: "",
  vr_date: "",
  ac_name: "",
  status: "A",
  ac_amt: 0,
};

const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {
    setHeader: (state, action) => ({ ...state, ...action.payload }),
    updateAmount: (state, action) => { state.ac_amt = action.payload },
    resetHeader: () => initialState
  }
});

export const { setHeader, updateAmount, resetHeader } = headerSlice.actions;
export default headerSlice.reducer;
