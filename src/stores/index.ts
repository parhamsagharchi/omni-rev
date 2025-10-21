import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { rtkQueryErrorToaster } from "@/stores/middlewares";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

/** @slices */
import { persistSlice } from "@/stores/slices/persist";

/** @services */
import { authApi } from "@/stores/services/auth";
import { contactsApi } from "@/stores/services/contacts";
import { marketsApi } from "@/stores/services/markets";
import { categoriesApi } from "@/stores/services/categories";


const middleware = [
  rtkQueryErrorToaster,
  authApi.middleware,
  contactsApi.middleware,
  marketsApi.middleware,
  categoriesApi.middleware,
];

const reducers = {
  // slices
  [persistSlice.name]: persistSlice.reducer,

  // services
  [authApi.reducerPath]: authApi.reducer,
  [contactsApi.reducerPath]: contactsApi.reducer,
  [marketsApi.reducerPath]: marketsApi.reducer,
  [categoriesApi.reducerPath]: categoriesApi.reducer,
};

const rootReducer = combineReducers(reducers);

const persistConfig = {
  key: "root",
  storage,
  whitelist: [persistSlice.name],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(...middleware),
});

setupListeners(store.dispatch);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export const persistor = persistStore(store);