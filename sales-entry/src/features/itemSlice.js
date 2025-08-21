import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchItems = createAsyncThunk("items/fetch", async () => {
  const res = await axios.get("http://5.189.180.8:8010/item");
  return res.data;
});

const itemSlice = createSlice({
  name: "items",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => { state.status = "loading" })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.list = action.payload
      })
      .addCase(fetchItems.rejected, (state) => { state.status = "failed" })
  }
});

export default itemSlice.reducer;
