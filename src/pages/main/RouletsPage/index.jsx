import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import RouletsCards from "../../../components/RouletteCards";
const RouletsPage = () => {
  return (
    <section className="roulettes">
      <Card className="content_card">
        <h1>Рулетки</h1>
        <RouletsCards />
      </Card>
    </section>
  );
};

export default RouletsPage;
