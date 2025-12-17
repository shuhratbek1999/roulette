import React from "react";
import { Link } from "react-router-dom";

const ShopCard = ({ id, name, banner, text }) => {
  return (
    <Link to={`/main/shop/${id}`} className="card">
      <img src={banner} alt="market avatar" className="avatar" />

      <div className="info">
        <span>
          {name}
        </span>
        <p>{text}</p>
      </div>
    </Link>
  );
};

export default ShopCard;
