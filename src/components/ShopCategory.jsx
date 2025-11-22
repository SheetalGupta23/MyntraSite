import React from "react";
// import "../App.css";

const ShopCategory = () => {
  return (
    <>
      <h2 style={{ textAlign: "center", margin: "40px 0 20px 0" }}>
        SHOP BY CATEGORY
      </h2>

      <div className="card-container d-flex justify-content-center flex-wrap align-items-start">
        {[
          "../makeup.jpg",
          "../watch.jpg",
          "../boy_wear.jpg",
          "../men_indian_wear.jpg",
          "../female_indian_wear.jpg",
          "../headset.jpg",
          "../grooming_device.jpg",
          "../laptop.jpg",
          "../sunglass.jpg",
          "../skincare.jpg",
        ].map((img, index) => (
          <div
            className="card"
            key={index}
            style={{
              width: "16rem",
              border: "none",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.41)",
              overflow: "hidden",
              transition: "transform 0.3s ease",
            }}
          >
            <div
              style={{
                height: "320px",
                background: `url(${img})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
              }}
            >
              <div
                style={{
                  height: "100px",
                  background: "url(../bg.jpg)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  zIndex: "1",
                  width: "95%",
                  marginBottom: "7px",
                  color: "whitesmoke",
                  textAlign: "center",
                }}
              >
               <h6>Home Decore</h6>
               <h4>40%-50% OFF</h4>
               <p>Shop Now</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ShopCategory;
