import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <div className="empty-cart-container">
      <FaCartPlus className="empty-cart-icon" />
      <h2>Your Cart is Empty</h2>
      <p>Add some products to make it happy 😊</p>
      <Link to="/" className="shop-now-btn">
        Start Shopping
      </Link>
    </div>
  );
};

export default EmptyCart;
