import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "./persist.init";
import type { PayloadAction, SliceCaseReducers } from "@reduxjs/toolkit";
import type { IPersistSlice } from "./persist.types";
import { LocalStorage } from "@/enums/storage.enum";

export const reducers: SliceCaseReducers<IPersistSlice> = {
  setIsAuthenticated(state, action: PayloadAction<boolean>) {
    state.isAuthenticated = action.payload;
  },
};

export const persistSlice = createSlice({
  name: LocalStorage.PersistedStore,
  initialState,
  reducers,
});

export const { setIsAuthenticated } = persistSlice.actions;
export default persistSlice.reducer;
