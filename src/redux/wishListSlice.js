import { createSlice } from "@reduxjs/toolkit";

export const wishListSlice = createSlice({
  name: "wishList",
  initialState: {
    wishListItems: [], // fixed spelling
  },
  reducers: {
    addToWishList: (state, action) => {
      state.wishListItems.push(action.payload);
      alert("Product added to wish list");
    },
    removeFromWishList: (state, action) => {
      state.wishListItems = state.wishListItems.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { addToWishList, removeFromWishList } = wishListSlice.actions;
export default wishListSlice.reducer;
