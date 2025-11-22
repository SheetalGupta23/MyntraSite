import React from "react";

const ShopBags = () => {
  return (
    <>
      <h2 style={{ textAlign: "center", margin: "40px 0 20px 0" }}>
        MEDAL WORTHY BRANDS TO BAG
      </h2>

      <div
        className="card-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "12px", // smaller gap for tighter layout
          padding: "0 20px",
        }}
      >
        {[
          "../femaleFashion.jpg",
          "../maleFashion.jpg",
          "../earing.jpg",
          "../female_indian_wear.jpg",
          "../femaleShoe.jpg",
          "../maleShoe.jpg",
        ].map((img, index) => (
          <div
            className="card"
            key={index}
            style={{
              width: "16rem",
              border: "none",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.41)",
              borderRadius: "10px",
              overflow: "hidden",
              transition: "transform 0.3s ease",
            }}
          >
            <img
              src={img}
              className="card-img-top"
              alt="product"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default ShopBags;
