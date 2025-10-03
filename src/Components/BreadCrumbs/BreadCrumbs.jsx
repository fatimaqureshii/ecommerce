import React from "react";
import "./BreadCrumbs.css";
import arrow from "../Assests/breadcrum_arrow.png";

const BreadCrumbs = (props) => {
  const { product } = props;
  return (
    <div className="breadcrumbs">
      Home <img src={arrow} alt="arrow" /> Shop <img src={arrow} alt="arrow" />{" "}
      {product.category} <img src={arrow} alt="arrow" /> {product.name}
    </div>
  );
};

export default BreadCrumbs;
