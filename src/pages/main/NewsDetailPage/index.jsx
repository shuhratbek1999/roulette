import React from "react";
import { useParams } from "react-router-dom";
import { newsData } from "@/data/newsData";
import "./index.style.scss";
import calendarIcon from "@/assets/calendar.svg";

const NewsDetailPage = () => {
  const { id } = useParams();

  const newsItem = newsData.find(
    (item) => item.id === Number(id)
  );

  if (!newsItem) {
    return <h2>Новость не найдена</h2>;
  }

  return (
    <div className="content_wrap">
      <div className="news_detail">

        <img
          className="news_banner"
          src={newsItem.banner}
          alt={newsItem.title}
        />
        <h1>{newsItem.title}</h1>
        <span className="news_date">
          <img src={calendarIcon} alt="calendar icon" />
          {newsItem.date}
        </span>
        <p className="news_text">{newsItem.text}</p>
      </div>
    </div>
  );
};

export default NewsDetailPage;
