import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import FootBar from "../components/FootBar";
import { addToCart } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import NavBar from "../components/NavBar";
import { addToWishList } from "../redux/wishListSlice";

function ProductDetails() {
  const dispatch = useDispatch();
  const { id } = useParams(); // get product id from URL
  const { items } = useSelector((state) => state.products); // from redux store

  // find product by id
  const product = items.find((p) => p.id === parseInt(id));

  if (!product) return <h2><i class='bx bx-error'></i> Product not found</h2>;

  return (
    <div>
      <NavBar />
      <div className="product-details">
        <img src={product.image} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <hr />
          <p className="priceTag">${product.price}</p>
          <button onClick={() => dispatch(addToCart(product))} className="cartBtn">Add to Cart</button>
          <button onClick={() => dispatch(addToWishList(product))} className="wishListbtn">Add to WishList</button>
        </div>
      </div>
      <FootBar />
    </div>
  );
}

export default ProductDetails;
