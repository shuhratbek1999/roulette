import React, { useEffect, useState } from "react";
import { Card, Spin, Empty } from "antd";
import jwtAxios from "@/auth/jwt-api";

import arrowBottomLeft from "@/assets/arrow-bottom-left.svg";
import arrowTopRight from "@/assets/arrow-top-right.svg";

const Transaction = () => {
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await jwtAxios.get("/kek/users/transactions/list", {
        params: {
          page_size: 50,
          prev_id: 0,
        },
      });

      if (res.data?.status) {
        setTransactions(res.data.transactions || []);
      }
    } catch (err) {
      console.error("Transaction fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  /* -------- GROUP BY DATE -------- */
  const groupedByDate = transactions.reduce((acc, item) => {
    const dateKey = new Date(item.date * 1000).toLocaleDateString("ru-RU");
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(item);
    return acc;
  }, {});

  if (loading) {
    return (
      <Card className="content_card">
        <Spin />
      </Card>
    );
  }

  if (!transactions.length) {
    return (
      <Card className="content_card">
        <Empty description="Транзакции отсутствуют" />
      </Card>
    );
  }

  return (
    <Card className="content_card">
      <div className="transaction">
        <h1>История транзакций</h1>

        <div className="boxs_content">
          {Object.entries(groupedByDate).map(([date, items]) => (
            <div className="boxs_wrap" key={date}>
              <span className="date_spn">{date}</span>

              <div className="boxs">
                {items.map((item, index) => {
                  const isDeposit = item.amount_btc > 0;

                  return (
                    <React.Fragment key={item.id}>
                      <div className="box">
                        <div className="info">
                          <div className={`icon ${isDeposit ? "deposit" : "withdraw"}`}>
                            <img
                              src={isDeposit ? arrowBottomLeft : arrowTopRight}
                              alt="icon"
                            />
                          </div>

                          <div className="price">
                            <p>{item.comment || "Транзакция"}</p>
                            <span>
                              {isDeposit ? "+" : "-"}
                              {Math.abs(item.amount_btc)} BTC
                            </span>
                          </div>
                        </div>

                        <span className="time">
                          {new Date(item.date * 1000).toLocaleTimeString("ru-RU", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>

                      {index !== items.length - 1 && <div className="line"></div>}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default Transaction;