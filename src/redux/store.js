import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import cartReducer from "./cartSlice";
import wishListReducer from "./wishListSlice";
import searchReducer from "../redux/searchSlice";

const store = configureStore({
    reducer: {
        products: productsReducer,
        cart: cartReducer,
        wishList: wishListReducer,
        search: searchReducer,
    },
});

export default store;
