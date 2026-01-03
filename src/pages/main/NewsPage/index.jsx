import React from "react";
import NewsCard from "./NewsCard";
import "./index.style.scss";
import { newsData } from "@/data/newsData";

const NewsPage = () => {
  return (
    <div className="content_wrap">
      <div className="news_cards">
        {newsData.map((item) => (
          <NewsCard
            key={item.id}
            id={item.id}
            title={item.title}
            date={item.date}
            banner={item.banner}
            text={item.text}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
