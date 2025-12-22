import React, { useState } from "react";
import { Link } from "react-router-dom";
import starIcon from "../../../../assets/star-filled.svg";
import xIcon from "../../../../assets/x-icon.svg";
import shopData from "../../../../data/shopData";
import "./index.style.scss";

const ShopCard = ({ id, name, banner, text, rating, reviews }) => {
  const [categories, setCategories] = useState([
    "Товар",
    "Город",
    "Район",
  ]);

  const handleDeleteCategory = (index) => {
    setCategories((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div className="shop_cards">
      <div className="category_list">
        {categories.map((item, index) => (
          <button key={index}>
            {item}
            <span
              style={{ cursor: "pointer", marginLeft: "5px" }}
              onClick={() => handleDeleteCategory(index)}
            >
              <img src={xIcon} alt="X icon" />
            </span>
          </button>
        ))}
      </div>

      <div className="cards">
        {shopData.map((item) => (
          <Link to={`/main/shop/${item.id}`} className="card">
            <img src={item.banner} alt="market avatar" className="avatar" />

            <div className="info">
              <span>
                {item.name}
              </span>
              <div className="rating">
                <img src={starIcon} alt="Star icon" />
                <b>{item.rating}</b>
                <span>{item.reviews}</span>
              </div>
              <p>{item.text}</p>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
};

export default ShopCard;
