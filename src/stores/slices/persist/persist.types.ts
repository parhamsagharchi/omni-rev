import { PayloadAction } from "@reduxjs/toolkit";

export interface IPersistSlice {
  isAuthenticated: boolean;
}
export interface IPersistReducers  {
  setIsAuthenticated: (state: IPersistSlice, action: PayloadAction<boolean>) => void;
};