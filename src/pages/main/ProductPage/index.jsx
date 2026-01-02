import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import ShopCard from "@/components/ShopCard";

const ProductPage = () => {

 

  return (
    <section className="shop product">
      <div className="content_wrap">
        <Card className="content_card">
          <div className="content">
            <h1>Магазины</h1>
            <p className="product-text">Категории товаров</p>
            <ShopCard />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ProductPage;
