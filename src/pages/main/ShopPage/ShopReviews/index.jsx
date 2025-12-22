import React from "react";
import { Progress } from "antd";
import "./index.style.scss";

import reviewAvatar from "../../../../assets/head-avatar.png";
import starFilled from "../../../../assets/star-filled.svg";
import starHalf from "../../../../assets/star-half.svg";

const reviews = [
  {
    id: 1,
    avatar: reviewAvatar,
    name: "DOGtg",
    subtitle: "Шоколадное печенье вкусное 1г",
    city: "Ростов",
    date: "29 марта 2025",
    rating: 5,
    text:
      "Шоколадное печенье от просто восхитительное! Нежный вкус какао и рассыпчатая текстура делают его идеальным угощением к чаю. Обязательно попробую его снова!",
  },
  {
    id: 2,
    avatar: reviewAvatar,
    name: "DOGtg",
    subtitle: "Шоколадное печенье вкусное 1г",
    city: "Ростов",
    date: "29 марта 2025",
    rating: 5,
    text:
      "Шоколадное печенье от просто восхитительное! Нежный вкус какао и рассыпчатая текстура делают его идеальным угощением к чаю. Обязательно попробую его снова!",
  },
  {
    id: 3,
    avatar: reviewAvatar,
    name: "DOGtg",
    subtitle: "Шоколадное печенье вкусное 1г",
    city: "Ростов",
    date: "29 марта 2025",
    rating: 5,
    text:
      "Шоколадное печенье от просто восхитительное! Нежный вкус какао и рассыпчатая текстура делают его идеальным угощением к чаю. Обязательно попробую его снова!",
  },
];

const ShopReviews = () => {
  return (
    <div className="shop_reviews">
      <div className="reviews_left">
        {reviews.map((item) => (
          <div className="review_card" key={item.id}>
            <div className="review_header">
              <img className="avatar" src={item.avatar} alt="Avatar" />
              <div className="head_info">
                <div className="name">
                  <h4>{item.name}</h4>
                  <p className="date">{item.date}</p>
                </div>
                <span>{item.subtitle}</span>
              </div>
            </div>

            <div className="stars_wrap">
              <div className="stars">
                <img src={starFilled} alt="Star" width={24} height={24} />
                <img src={starFilled} alt="Star" width={24} height={24} />
                <img src={starFilled} alt="Star" width={24} height={24} />
                <img src={starFilled} alt="Star" width={24} height={24} />
                <img src={starHalf} alt="Star" width={24} height={24} />
              </div>
              <span>{item.city}</span>
            </div>

            <p className="review_text">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="reviews_right">
        <div className="result">
          <h2>4.6</h2>
          <div className="stars">
            <img src={starFilled} alt="Star" width={24} height={24} />
            <img src={starFilled} alt="Star" width={24} height={24} />
            <img src={starFilled} alt="Star" width={24} height={24} />
            <img src={starFilled} alt="Star" width={24} height={24} />
            <img src={starHalf} alt="Star" width={24} height={24} />
          </div>
          <p className="count">На основе 172 отзывов</p>
        </div>

        <div className="progress_list">
          <div className="progress_item">
            <div className="top">
              <span>Отлично</span>
              <b>137</b>
            </div>
            <Progress percent={35} showInfo={false} />
          </div>

          <div className="progress_item">
            <div className="top">
              <span>Хорошо</span>
              <b>20</b>
            </div>
            <Progress percent={10} showInfo={false} />
          </div>

          <div className="progress_item">
            <div className="top">
              <span>Средне</span>
              <b>9</b>
            </div>
            <Progress percent={5} showInfo={false} />
          </div>

          <div className="progress_item">
            <div className="top">
              <span>Плохо</span>
              <b>11</b>
            </div>
            <Progress percent={6} showInfo={false} />
          </div>

          <div className="progress_item">
            <div className="top">
              <span>Ужасно</span>
              <b>20</b>
            </div>
            <Progress percent={10} showInfo={false} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopReviews;
