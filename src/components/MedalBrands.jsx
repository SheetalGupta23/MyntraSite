import React from "react";
import "../App.css";

const MedalBrands = () => {
  return (
    <div
      id="carouselExampleDark"
      className="carousel carousel-dark slide"
      data-bs-ride="carousel"
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.57)",
        borderRadius: "15px",
      }}
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
          style={{ backgroundColor: "#ff3e6c" }}
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide-to="1"
          aria-label="Slide 2"
          style={{ backgroundColor: "#ff3e6c" }}
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide-to="2"
          aria-label="Slide 3"
          style={{ backgroundColor: "#ff3e6c" }}
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner rounded-4 overflow-hidden shadow-lg">
        <div className="carousel-item active" data-bs-interval="4000">
          <div className="carousel-img-wrapper">
            <img
              src="../menCloth.jpg"
              className="d-block w-100 carousel-img"
              alt="Men clothing"
            />
            <div className="carousel-overlay"></div>
          </div>
          <div className="carousel-caption d-md-block text-start px-4">
            <h3
              style={{
                fontWeight: "700",
                color: "#fff",
                textShadow: "1px 1px 6px rgba(0,0,0,0.7)",
              }}
            >
              Men’s Collection
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#f8f9fa",
                textShadow: "1px 1px 4px rgba(0,0,0,0.6)",
              }}
            >
              Explore the best styles for every occasion.
            </p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="4000">
          <div className="carousel-img-wrapper">
            <img
              src="../womenCloth.jpg"
              className="d-block w-100 carousel-img"
              alt="Women clothing"
            />
            <div className="carousel-overlay"></div>
          </div>
          <div className="carousel-caption d-md-block text-start px-4">
            <h3
              style={{
                fontWeight: "700",
                color: "#fff",
                textShadow: "1px 1px 6px rgba(0,0,0,0.7)",
              }}
            >
              Women’s Collection
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#f8f9fa",
                textShadow: "1px 1px 4px rgba(0,0,0,0.6)",
              }}
            >
              Fashion that defines your elegance.
            </p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="4000">
          <div className="carousel-img-wrapper">
            <img
              src="../genZ.jpg"
              className="d-block w-100 carousel-img"
              alt="Gen Z Collection"
            />
            <div className="carousel-overlay"></div>
          </div>
          <div className="carousel-caption d-md-block text-start px-4">
            <h3
              style={{
                fontWeight: "700",
                color: "#fff",
                textShadow: "1px 1px 6px rgba(0,0,0,0.7)",
              }}
            >
              Gen Z Collection
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#f8f9fa",
                textShadow: "1px 1px 4px rgba(0,0,0,0.6)",
              }}
            >
              Trendy looks for the modern generation.
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleDark"
        data-bs-slide="prev"
        style={{ filter: "drop-shadow(0 0 3px rgba(0,0,0,0.7))" }}
      >
        <span
          className="carousel-control-prev-icon"
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(255, 62, 108, 0.8)",
            borderRadius: "50%",
          }}
        ></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleDark"
        data-bs-slide="next"
        style={{ filter: "drop-shadow(0 0 3px rgba(0,0,0,0.7))" }}
      >
        <span
          className="carousel-control-next-icon"
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(255, 62, 108, 0.8)",
            borderRadius: "50%",
          }}
        ></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default MedalBrands;
