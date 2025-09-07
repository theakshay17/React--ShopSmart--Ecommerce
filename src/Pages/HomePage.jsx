import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
import NavBar from "../components/NavBar";
import ProductCard from "../components/ProductCard";
import FootBar from "../components/FootBar";

function HomePage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  return (
    <div>
      <NavBar />

      {/* Loader */}
      {status === "loading" && (
        <div className="loader-container">
        <div className="loader">
          <span></span>
          <span></span>
          <span></span>
        </div>
    </div>
      )}

      {/* Error */}
    {status === "failed" && (
       <div className="error-container">
        <div className="error-icon">⚠️</div>
        <p className="error-message">{message}</p>
        </div>
    )}

      {/* Success */}
      {status === "succeeded" && (
        <div className="homeContainer">
          {/* Advertisement Section */}
          {items.map((product) =>
            product.id === 4 ? (
              <div className="advertisement" key={product.id}>
                <div className="description">
                  <div className="heading">
                    <h1>Discover</h1>
                    <h1>Your Style</h1>
                  </div>
                  <p>
                    Find your perfect outfit from our wide selection of exclusive clothes.
                  </p>
                  <button>Shop Now</button>
                </div>
                <div className="addImage">
                  <img src={product.image} alt={product.title} />
                </div>
              </div>
            ) : null
          )}

          {/* Featured Products Section */}
          <div className="featuredProductsContainer">
            <div className="heading">
              <h1>Featured Products</h1>
            </div>
            <div className="products">
              <ProductCard />
            </div>
          </div>
        </div>
      )}
      <FootBar />
    </div>
  );
}

export default HomePage;
