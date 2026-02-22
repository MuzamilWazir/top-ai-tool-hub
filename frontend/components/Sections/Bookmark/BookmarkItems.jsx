"use client";
import React from "react";
import { Bookmark } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addBookmark, removeBookmark } from "@/lib/features/BookMarkSlicer";

const BookmarkItems = ({ data }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state) => state.bookmarks.item);

  return (
    <button
      onClick={() => {
        const isBookmarked = bookmarks.some((b) => b._id === data._id);

        if (isBookmarked) {
          dispatch(removeBookmark(data._id));
        } else {
          dispatch(addBookmark(data));
        }
      }}
    >
      <Bookmark
        className={`cursor-pointer ${
          bookmarks.some((b) => b._id === data._id)
            ? "fill-[#3B82F6] text-[#3B82F6]"
            : "text-[#3B82F6]"
        }`}
      />
    </button>
  );
};

export default BookmarkItems;
