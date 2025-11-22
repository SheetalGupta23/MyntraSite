import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import WishlistItem from "./WishlistItem";

const Wishlist = () => {
  const obj_items = [
    {
      id: "001",
      image: "/bag.jpg",
      company: "Carlton London",
      item_name: "Rhodium-Plated CZ Floral Studs",
      original_price: 1045,
      current_price: 606,
      discount_percentage: 42,
      return_period: 7,
      delivery_date: "10 Oct 2023",
      rating: {
        stars: 4.5,
        count: 1400,
      },
    },
    {
      id: "002",
      image: "/earing.jpg",
      company: "Carlton London",
      item_name: "Rhodium-Plated CZ Floral Studs",
      original_price: 1045,
      current_price: 606,
      discount_percentage: 42,
      return_period: 7,
      delivery_date: "10 Oct 2023",
      rating: {
        stars: 4.5,
        count: 1400,
      },
    },
    {
      id: "003",
      image: "/girl_wear.jpg",
      company: "Carlton London",
      item_name: "Rhodium-Plated CZ Floral Studs",
      original_price: 1045,
      current_price: 606,
      discount_percentage: 42,
      return_period: 7,
      delivery_date: "10 Oct 2023",
      rating: {
        stars: 4.5,
        count: 1400,
      },
    },
  ];
  return (
    <>
      <Header />
      <WishlistItem obj_items={obj_items} />
      <Footer />
    </>
  );
};

export default Wishlist;
