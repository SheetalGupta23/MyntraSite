import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import BagSummary from "./BagSummary";
import { useSelector } from "react-redux";

const Bag = () => {
  const allItems = useSelector((store) => store.item);
  const itemsId = useSelector((store) => store.bag_slice);
  const selectedItem = allItems.filter((item) => {
    const addedItemId = itemsId.indexOf(item.id) >= 0;
    return addedItemId;
  });

  return (
    <>
      <Header />

      <BagSummary obj_items={selectedItem} />

      <Footer />
    </>
  );
};

export default Bag;
