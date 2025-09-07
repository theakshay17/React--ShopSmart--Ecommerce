import FootBar from "../components/FootBar";
import NavBar from "../components/NavBar";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishList } from "../redux/wishListSlice";
import { addToCart} from "../redux/cartSlice";

function WishList() {
  const { wishListItems } = useSelector((state) => state.wishList);
  const dispatch = useDispatch();

  return (
    <div>
      <NavBar />
      <div className="wishListContainer">
        <h1>Your Wishlist</h1>

        {wishListItems.length === 0 ? (
          <h1 className="errorPara">No items in wishlist</h1>
        ) : (
          <div className="listItems">
            {wishListItems.map((item) => (
              <div key={item.id} className="wishItem">
                <img src={item.image} alt={item.title} />
                <div className="wishItemdes">
                    <h3 >{item.title}</h3>
                    <p>₹{item.price}</p>
                    <button onClick={() => dispatch(removeFromWishList(item.id))}>Remove From List</button>
                    <button onClick={() => dispatch(addToCart(item.id))}>Add To Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <FootBar />
    </div>
  );
}

export default WishList;
