import React from "react";
import "./index.style.scss";
import { Card } from "antd";
import { Link, useNavigate } from "react-router-dom";

import caretLeft from "../../../../assets/caret-left.svg";
import smsIcon from "../../../../assets/sms-icon.svg";
import starIcon from "../../../../assets/star-filled.svg";

const ShopBanner = ({
  banner,
  photo,
  shopName,
  description,
  statusText,
  isStopped,
}) => {
  const navigate = useNavigate();
  const getImageUrl = (uuid) => {
    if (!uuid) return null;
    if (uuid.startsWith("http")) {
      return uuid;
    }
    return `https://messenger-app.cc/kek/files/get?uuid=${uuid}`;
  };

  const bannerUrl = getImageUrl(banner);
  const photoUrl = getImageUrl(photo);

  const defaultBanner =
    "https://via.placeholder.com/1200x300/e8e8e8/666?text=No+Banner";
  const defaultAvatar =
    "https://via.placeholder.com/100/e8e8e8/666?text=No+Photo";

  return (
    <Card className="content_card">
      <div className="shop_banner">
        <div className="prev_page">
          <button onClick={() => navigate(-1)}>
            <img src={caretLeft} alt="Back" />
            Назад
          </button>
        </div>

        <div className="banner_wrap">
          <img
            src={bannerUrl || defaultBanner}
            alt="Banner"
            className="banner_img"
            onError={(e) => {
              if (e.target.src !== defaultBanner) {
                e.target.src = defaultBanner;
              }
            }}
          />

          {/* Shop info */}
          <div className="banner_info">
            <div className="box">
              <img
                src={photoUrl || defaultAvatar}
                alt="Avatar"
                className="shop_avatar"
                onError={(e) => {
                  if (e.target.src !== defaultAvatar) {
                    e.target.src = defaultAvatar;
                  }
                }}
              />
              <div className="box_text">
                <h2>{shopName || "Магазин"}</h2>
                <p>{description || "Тавсиф мавжуд эмас"}</p>
                <div className="shop_status">
                  <span
                    className={`status_badge ${
                      isStopped ? "stopped" : "active"
                    }`}
                  >
                    {statusText || "Статус"}
                  </span>
                </div>
              </div>
            </div>

            <Link to="#" className="sms_btn">
              <img src={smsIcon} alt="SMS" />
              <span>Написать</span>
            </Link>
          </div>

          <div className="items">
            <div className="item">
              <h2>
                <img src={starIcon} alt="Star" />
                5.0
              </h2>
              <p>0 отзывов</p>
            </div>
            <div className="item">
              <h2>0</h2>
              <p>Заказов</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ShopBanner;
