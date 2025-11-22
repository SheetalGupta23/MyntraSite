import React from "react";
import { PacmanLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="d-flex justify-content-center flex-column align-items-center gap-3">
      <PacmanLoader color="#f61b7ae2" />
      <p className="text-secondary">Loading the data...</p>
    </div>
  );
};

export default Loader;
