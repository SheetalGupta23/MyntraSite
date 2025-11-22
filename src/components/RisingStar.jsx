import React from "react";
import "../App.css";
import HomeItem from "./HomeItem";
import { useSelector } from "react-redux";

const RisingStar = () => {
  const items = useSelector((store) => store.item);

  return (
    <>
      <h2 style={{ textAlign: "center", margin: "40px 0 20px 0" }}>
        RISING STARS
      </h2>

      <div className="card-container d-flex justify-content-center flex-wrap align-items-start gap-6">
        {items.map((allData) => (
          <HomeItem allData={allData} key={allData.id} />
        ))}
      </div>
    </>
  );
};

export default RisingStar;
