import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import Transaction from "./Transaction";

const FinancePage = () => {
  return (
    <section className="finance">
      <Card className="content_card">
        <h1>Мои финансы</h1>
        <div className="finance_wrap">
          <div className="total">
            <b>0,00145463 BTC</b>
            <span>≈ 13 137.71 ₽</span>
          </div>
          <div className="tabs">
            <button>Пополнить</button>
            <button id="withdraw">Вывести</button>
          </div>
        </div>
      </Card>
      <Transaction /> 
    </section>
  );
};

export default FinancePage;
