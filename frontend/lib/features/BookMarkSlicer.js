import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const BookmarkSlicer = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    addBookmark: (state, action) => {
      // const exists = state.items.find(
      //    (item) => item._id === action.payload._id
      //   );

      //   if (!exists) {
      state.items.push(action.payload);
      //  }
    },

    removeBookmark: (state, action) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },

    clearBookmarks: (state) => {
      state.items = [];
    },
  },
});

export const { addBookmark, removeBookmark, clearBookmarks } =
  BookmarkSlicer.actions;

export default BookmarkSlicer.reducer;
