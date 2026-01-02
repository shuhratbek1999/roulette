import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import ShopCard from "@/components/ShopCard";

const ShopPage = () => {
  return (
    <section className="shop">
      <div className="content_wrap">
        <Card className="content_card">
          <div className="content">
            <h1>Магазины</h1>
            <p className="shop-text">Категории товаров</p>
            <ShopCard />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ShopPage;
