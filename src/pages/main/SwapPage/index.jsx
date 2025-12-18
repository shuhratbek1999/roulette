import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import SwapCard from "./SwapCard";
import swapData from "../../../data/swapData"; 

const SwapPage = () => {
  return (
    <section className="swap">
      <div className="content_wrap">
        <Card className="content_card">
          <h1>Обменные сервисы</h1>
          <div className="cards">
            {swapData.map((item) => (
              <SwapCard
                key={item.id}
                id={item.id}
                name={item.name}
                money={item.money}
                avatar={item.avatar}
                description={item.description}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default SwapPage;
