import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import { Link, useNavigate, useParams } from "react-router-dom";
import shopData from "../../../../data/shopData";

import caretLeft from "../../../../assets/caret-left.svg";
import smsIcon from "../../../../assets/sms-icon.svg";
import starIcon from "../../../../assets/star-filled.svg";

const ShopBanner = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const item = shopData.find((el) => el.id === Number(id));

  return (
    <Card className="content_card">
      <div className="shop_banner">
        {/* TOP */}
        <div className="prev_page">
          <button onClick={() => navigate(-1)}>
            <img src={caretLeft} alt="" />
            Назад
          </button>
        </div>

        <div className="banner_wrap">
          <img src={item.banner} alt="Banner" className="banner_img" />
          <div className="banner_info">
            <Link to="" className="box">
              <img src={item.avatar} alt="Avatar" />
              <div className="box_text">
                <h2>{item.name}</h2>
                <p>{item.text}</p>
              </div>
            </Link>
            <Link to="" className="sms_btn">
              <img src={smsIcon} alt="SMS" />
              <span>Написать</span>
            </Link>
          </div>
          <div className="items">
            <div className="item">
              <h2>
                <img src={starIcon} alt="Star" />
                {item.rating}
              </h2>
              <p>{item.reviews} отзывов </p>
            </div>
            <div className="item">
              <h2>{item.order}</h2>
              <p>Заказов</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ShopBanner;
