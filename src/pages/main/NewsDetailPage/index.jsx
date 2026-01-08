import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getArticleById } from "@/services/api/articles";
import { getImageUrl } from "@/services/helper/imageHelper";
import "./index.style.scss";
import calendarIcon from "@/assets/calendar.svg";
import caretLeft from "@/assets/caret-left.svg";

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        setLoading(true);
        const response = await getArticleById(Number(id));

        if (response.status && response.article) {
          setArticle(response.article);
        } else {
          setError("Новость не найдена");
        }
      } catch (err) {
        console.error("Error loading article:", err);
        setError("Ошибка загрузки новости");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchArticle();
    }
  }, [id]);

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

  if (error || !article) {
    return (
      <div className="content_wrap">
        <div className="error">{error || "Новость не найдена"}</div>
      </div>
    );
  }

  return (
    <div className="content_wrap">
      <div className="news_detail">
        <div className="prev_page">
          <button onClick={() => navigate(-1)}>
            <img src={caretLeft} alt="caret Down" />
            Назад
          </button>
        </div>
        <img
          className="news_banner"
          src={getImageUrl(article.photos?.[0])}
          alt={article.name}
        />
        <div className="body">
          <h1>{article.name}</h1>
          <span className="news_date">
            <img src={calendarIcon} alt="calendar icon" />
            {formatDate(article.date)}
          </span>
          <p className="news_text">{article.content}</p>

          {/* Additional photos if any */}
          {article.photos && article.photos.length > 1 && (
            <div className="additional_photos">
              {article.photos.slice(1).map((photoUuid, index) => (
                <img
                  key={index}
                  src={getImageUrl(photoUuid)}
                  alt={`${article.name} - photo ${index + 2}`}
                  className="additional_photo"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
