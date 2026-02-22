import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import BookmarkReducer from "./features/BookMarkSlicer";

const persistConfig = {
  key: "bookmarks",
  storage,
};

const persistedBookmarkReducer = persistReducer(persistConfig, BookmarkReducer);

export const store = configureStore({
  reducer: {
    bookmarks: persistedBookmarkReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
