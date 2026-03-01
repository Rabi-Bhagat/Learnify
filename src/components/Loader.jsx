import React from "react";
import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="spinner"></div>
        <h2 className="loader-text">Learnify<span className="dot">.</span></h2>
      </div>
    </div>
  );
};

export default Loader;
