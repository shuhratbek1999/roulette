import React from "react";
import calendarIcon from "../../../../assets/calendar.svg";
import { Card } from "antd";

const Transaction = ({ title, date, banner, text }) => {
  return (
    <Card className="content_card">
      <div className="news_card">
        <div className="card_title">
          <h2>{title}</h2>
          <span className="news_date">
            <img src={calendarIcon} alt="calendar icon" />
            {date}
          </span>
        </div>

        <img className="news_banner" src={banner} alt="Banner" />

        <p className="news_text">{text}</p>
      </div>
    </Card>
  );
};

export default Transaction;
