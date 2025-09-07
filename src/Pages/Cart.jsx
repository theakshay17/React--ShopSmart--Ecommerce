import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromCart } from "../redux/cartSlice";
import NavBar from "../components/NavBar";
import FootBar from "../components/FootBar";

function Cart() {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div >
        <NavBar />
      {cartItems.length === 0 ? (
        <div className="emptyCartDiv">
          <h1>Cart is Empty!</h1>
          <p>Add some products to make the cart beautiful...</p>
          <Link to="/home">Start Shopping</Link>
        </div>
      ) : (
        <div className="cartItemsDiv">
          {cartItems.map((item) => (
            <div className="items" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="des">
                <h1>{item.title}</h1>
                <p>${item.price}</p>
                <div className="removeBtn">
                  <button onClick={() => dispatch(removeFromCart(item.id))}>
                    Remove from cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <FootBar />
    </div>
  );
}

export default Cart;
