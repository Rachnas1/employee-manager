import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import staff, { type StaffState } from "./staffSlice";

export const createStore = (saved?: StaffState) =>
  configureStore({
    reducer: { staff },
    preloadedState: saved ? { staff: saved } : undefined,
  });

export type AppStore = ReturnType<typeof createStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export const useAppDispatch = useDispatch.withTypes<AppStore["dispatch"]>();
export const useAppSelector = useSelector.withTypes<RootState>();
