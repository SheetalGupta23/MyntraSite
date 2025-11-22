import React from "react";
import { CgProfile } from "react-icons/cg";
import { FaRegHeart } from "react-icons/fa";
import { IoBagHandleOutline } from "react-icons/io5";
import "../App.css"; // correct path
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const bagSliceState = useSelector((store) => store.bag_slice);
  const badgeNumber = bagSliceState.length;
  const dispatch = useDispatch();
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <img src="/myntra_logo.jpg" alt="Logo" />
        </Link>

        {/* Navigation Menu */}
        <nav>
          <ul className="nav-menu">
            {["Men", "Women", "Kids", "Home", "Beauty", "GenZ", "Studio"].map(
              (item) => (
                <li key={item}>
                  <Link to="/" className="nav-link">
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="search"
            className="search-input"
            placeholder="Search for products, brands and more"
          />
        </div>

        {/* Icons Section */}
        <div className="header-icons">
          <div className="icon-item">
            <Link to="/" className="icon-link">
              <CgProfile />
            </Link>
            <p>Profile</p>
          </div>

          <div className="icon-item">
            <Link to="/wishlist" className="icon-link">
              <FaRegHeart />
            </Link>
            <p>Wishlist</p>
          </div>

          <div className="icon-item bag-container">
            <Link to="/bag" className="icon-link">
              <IoBagHandleOutline />
              <span className="bag-badge">{badgeNumber}</span>
            </Link>
            <p>Bag</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
