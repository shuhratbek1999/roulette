import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import DesignerCard from "./DesignerCard";
import designersData from "../../../data/designersData";

const DesignersPage = () => {
  const categories = [
    "Графика",
    "UX/UI",
    "Моушен",
    "3D",
    "AI-дизайн",
  ];

  return (
    <section className="market">
      <div className="content_wrap">
        <Card className="content_card">
          <h1>Дизайнеры</h1>

          <div className="category">
            <h5>Категории</h5>
            <div className="category_list">
              {categories.map((item, index) => (
                <button key={index}>{item}</button>
              ))}
            </div>
          </div>

          <div className="cards">
            {designersData.map((item) => (
              <DesignerCard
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

export default DesignersPage;
