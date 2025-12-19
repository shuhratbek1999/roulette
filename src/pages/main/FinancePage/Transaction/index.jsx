import React from "react";
import arrowBottomLeft from "@/assets/arrow-bottom-left.svg";
import arrowTopRight from "@/assets/arrow-top-right.svg";
import { Card } from "antd";

const transactionData = [
  {
    date: "Сегодня",
    items: [
      {
        id: 1,
        type: "deposit",
        title: "Пополнение средств",
        amount: "+0.00145463 BTC",
        time: "04:20",
        icon: arrowBottomLeft,
      },
      {
        id: 2,
        type: "withdraw",
        title: "Списание средств",
        amount: "-0.00050000 BTC",
        time: "16:48",
        icon: arrowTopRight,
      },
    ],
  },
  {
    date: "Вчера",
    items: [
      {
        id: 3,
        type: "deposit",
        title: "Пополнение средств",
        amount: "+0.00145463 BTC",
        time: "12:13",
        icon: arrowBottomLeft,
      },
    ],
  },
];

const Transaction = () => {
  return (
    <Card className="content_card">
      <div className="transaction">
        <h1>История транзакций</h1>

        <div className="boxs_content">
          {transactionData.map((group, index) => (
            <div className="boxs_wrap" key={index}>
              <span className="date_spn">{group.date}</span>

              <div className="boxs">
                {group.items.map((item, i) => (
                  <React.Fragment key={item.id}>
                    <div className="box">
                      <div className="info">
                        <div className={`icon ${item.type}`}>
                          <img src={item.icon} alt="transaction icon" />
                        </div>
                        <div className="price">
                          <p>{item.title}</p>
                          <span>{item.amount}</span>
                        </div>
                      </div>
                      <span className="time">{item.time}</span>
                    </div>

                    {i !== group.items.length - 1 && (
                      <div className="line"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default Transaction;
