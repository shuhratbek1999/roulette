import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import ShopCard from "./ShopCard";
import ShopRules from "./ShopRules";
import RouletsCards from "../../../components/RouletteCards";
import ShopReviews from "./ShopReviews";
import ShopBanner from "./ShopBanner";

const ShopPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: "Товары", component: <ShopCard /> },
    { label: "Отзывы", component: <ShopReviews /> },
    { label: "Правила", component: <ShopRules /> },
    { label: "Рулетки", component: <RouletsCards /> },
  ];

  return (
    <section className="shop">
      <div className="content_wrap">
        <ShopBanner />
        <Card className="content_card">
          <div className="category_tabs">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`tab ${activeTab === index ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="content">
            {tabs[activeTab].component}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ShopPage;
