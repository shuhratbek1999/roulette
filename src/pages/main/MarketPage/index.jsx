import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import MarketCard from "./MarketCard";
import marketData from "../../../data/marketData"; 

const MarketPage = () => {
  const categories = [
    "ТГ акканты",
    "ТГ звезды",
    "ТГ премиум",
    "ТГ автореги",
    "ТГ каналы",
    "ТГ боты",
    "ТГ номера",
  ];

  return (
    <section className="market">
      <div className="content_wrap">
        <Card className="content_card">
          <h1>Барахолка</h1>

          <div className="category">
            <h5>Категории товаров</h5>
            <div className="category_list">
              {categories.map((item, index) => (
                <button key={index}>{item}</button>
              ))}
            </div>
          </div>

          <div className="cards">
            {marketData.map((item) => (
              <MarketCard
                key={item.id}
                id={item.id}
                name={item.name}
                avatar={item.avatar}
                categories={item.categories}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default MarketPage;
