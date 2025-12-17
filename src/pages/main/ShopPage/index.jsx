import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import ShopCard from "./ShopCard";
import shopData from "../../../data/shopData";
import xIcon from "../../../assets/x-icon.svg"; 

const ShopPage = () => {
  // Categories state
  const [categories, setCategories] = useState([
    "Выпечка",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
    "Напитки",
  ]);

  // Delete category function
  const handleDeleteCategory = (index) => {
    setCategories((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="shop">
      <div className="content_wrap">
        <Card className="content_card">
          <h1>Магазины</h1>

          <div className="category">
            <h5>Категории товаров</h5>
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
          </div>

          <div className="cards">
            {shopData.map((item) => (
              <ShopCard
                key={item.id}
                id={item.id}
                banner={item.banner}
                name={item.name}
                text={item.text}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ShopPage;
