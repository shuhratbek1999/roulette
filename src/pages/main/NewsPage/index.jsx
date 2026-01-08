import React, { useEffect, useState } from "react";
import NewsCard from "./NewsCard";
import "./index.style.scss";
import { getArticlesList } from "@/services/api/articles";
import { getImageUrl } from "@/services/helper/imageHelper";

const NewsPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const response = await getArticlesList(50, 0);

        if (response.status && response.articles) {
          setArticles(response.articles);
        }
      } catch (err) {
        console.error("Error loading articles:", err);
        setError("Ошибка загрузки новостей");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Format Unix timestamp to readable date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  if (loading) {
    return (
      <div className="content_wrap">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="content_wrap">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="content_wrap">
        <div className="empty">Нет новостей</div>
      </div>
    );
  }

  return (
    <div className="content_wrap">
      <div className="news_cards">
        {articles.map((item) => (
          <NewsCard
            key={item.id}
            id={item.id}
            title={item.name}
            date={formatDate(item.date)}
            banner={getImageUrl(item.photos?.[0])}
            text={item.content}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
