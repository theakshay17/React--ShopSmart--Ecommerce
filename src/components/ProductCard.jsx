import { useSelector, useDispatch } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // basic styles
import "swiper/css/navigation"; // for arrows
import { Navigation } from "swiper/modules";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

function ProductCard() {
  const { items } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  return (
    <div className="carousel-container">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={3} // number of products visible
        breakpoints={{
          640: { slidesPerView: 1 }, // small screens
          768: { slidesPerView: 2 }, // tablets
          1024: { slidesPerView: 3 }, // desktop
        }}
      >
        {items.slice(1, 6).map((product) => (
          <SwiperSlide key={product.id}>
            <Link to={`/product/${product.id}`} className="productCard">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>
            </Link>
              <button onClick={() =>dispatch(addToCart(product))}>Add to Cart</button>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default ProductCard;
