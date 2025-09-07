import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../redux/searchSlice";
import { useState } from "react";

function NavBar() {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.search.term);
  const navigate = useNavigate();
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      dispatch(setSearchTerm(localSearch));
      navigate("/search-product"); // go to ProductsPage
    }
  };

  return (
    <div className="navBarContainer">
      <div className="navbar">
        {/* Logo */}
        <div className="navBarLogo">
          <Link to="/home">
            <i className="bx bx-shopping-bag"></i> ShopSmart
          </Link>
        </div>

        {/* Search */}
        <div className="searchBox">
          <div className="searchArea">
            <i className="bx bx-search"></i>
            <input
              type="text"
              placeholder="Search ShopSmart"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        </div>

        {/* Cart + Fav */}
        <div className="cartAndFav">
          <div className="favBtn">
            <Link to="/favourites"><i className="bx bxs-heart"></i></Link>
          </div>
          <div className="cartBtn">
            <Link to="/cart"><i className="bx bx-cart"></i> Cart</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
