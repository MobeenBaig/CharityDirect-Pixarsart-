import { configureStore, combineReducers } from "@reduxjs/toolkit";
import toysReducer from "../features/toys/toysSlice";
import storage from "redux-persist/lib/storage"; // localStorage
import { persistReducer, persistStore } from "redux-persist";

// Combine reducers (even if just one slice)
const rootReducer = combineReducers({
  toys: toysReducer,
});

// Persist configuration
const persistConfig = {
  key: "root",  // key in localStorage
  storage,
};

// Wrap reducer with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }), // avoid warnings
});

// Create persistor
export const persistor = persistStore(store);
