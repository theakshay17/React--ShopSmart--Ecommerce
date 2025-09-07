import { Route, Routes } from "react-router-dom";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import ResetPassword from "./Pages/ResetPassword";
import HomePage from "./Pages/HomePage";
import WishList from "./Pages/WishList";
import Cart from "./Pages/Cart";
import Profile from "./Pages/Profile";
import ProductDetails from "./Pages/ProductDetails";
import ProductsPage from "./Pages/ProductsPage";

function App(){
    return(
        <div>
            <Routes>
                <Route path="/" element={<LoginPage/>} />
                <Route path="/signup" element={<SignupPage/>} />
                <Route path="/resetpassword" element={<ResetPassword/>} />
                <Route path="/home" element={<HomePage />}></Route>
                <Route path="/favourites" element={<WishList />}></Route>
                <Route path="/cart" element={<Cart />}></Route>
                <Route path="/profile" element={<Profile />}></Route>
                <Route path="/product/:id" element={<ProductDetails />}></Route>
                <Route path="/search-product" element={<ProductsPage />}></Route>
            </Routes>
        </div>
    );
}

export default App;