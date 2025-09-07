import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";

function ProductsPage() {
  const { items } = useSelector((state) => state.products);
  const searchTerm = useSelector((state) => state.search.term);

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
        <NavBar />
        <div className="productsPage">
            <h2>Search Results for: "{searchTerm}"</h2>
                 <div className="products-grid">
                    {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <Link key={product.id} to={`/product/${product.id}`} className="productCard">
                        <img src={product.image} alt={product.title} />
                        <h3>{product.title}</h3>
                        <p>${product.price}</p>
                        </Link>
                ))
                ) : (
                <p>No products found.</p>
                )}
            </div>
        </div>
    </div>
  );
}

export default ProductsPage;
