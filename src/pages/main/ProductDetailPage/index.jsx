import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card } from "antd";
import "./index.style.scss";
import productData from "../../../data/productData";
import caretLeft from "../../../assets/caret-left.svg";
import caretDown from "../../../assets/caret-down2.svg";
import starIcon from "../../../assets/star-filled.svg";
import heartFilled from "../../../assets/heart-filled.svg";
import heartAdd from "../../../assets/heart-add.svg";
import ShopReviews from "../ShopDetailPage/ShopReviews";
import ShopBasket from "./ShopBasket";

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const toggleDescription = () => {
    setShowFullDescription((prev) => !prev);
  };

  const toggleHeart = () => {
    setLiked(!liked);
  };

  const item = productData.find((el) => el.id === Number(id));

  if (!item) {
    return <h2>Товар не найден</h2>;
  }

  return (
    <section className="product_detail">
      <div className="content_wrap">
        <Card className="content_card bg-none">
          {/* TOP SECTION */}
          <div className="prev_page">
            <button onClick={() => navigate(-1)}>
              <img src={caretLeft} alt="caret Down" />
              Назад
            </button>
          </div>

          <div className="product_breadcrumb">
            <Link onClick={() => navigate(-1)}>Прометей</Link>
            <span>/</span>
            <h1>{item.name}</h1>
          </div>

          {/* CARD INFO */}
          <div className="card_wrap">
            <div className="product_img relative">
              <button className="heart absolute top-2 right-2" onClick={toggleHeart}>
                <img
                  src={liked ? heartFilled : heartAdd}
                  alt={liked ? "heart filled" : "heart add"}
                />
              </button>

              <img
                src={item.banner}
                alt="Shop banner"
                className="banner_img"
              />
            </div>
            {/* DESCRIPTION */}
            <div className="info">
              <div className="top">
                <h2>{item.name}</h2>
                <div className="rating">
                  <img src={starIcon} alt="starIcon" width={20} height={20} />
                  <span className="rating_num">{item.rating}</span>
                  <span className="reviews_num">{item.reviews}</span>
                </div>
              </div>
              <div className="description_wrap">
                <div className="description">
                  {item.description
                    .slice(0, showFullDescription ? item.description.length : 1)
                    .map((desc, index) => (
                      <p key={index}>{desc}</p>
                    ))
                  }
                </div>
                <button className="more" onClick={toggleDescription}>
                  {showFullDescription ? "Скрыть" : "Показать полностью"}
                  <img src={caretDown} alt="caret down" width={20} height={20}
                    style={{
                      transform: showFullDescription ? "rotateX(180deg)" : "rotateX(0deg)",
                    }}
                  />
                </button>
              </div>
            </div>
          </div>
        </Card>

        <ShopBasket />

        <Card className="content_card bg-none">
          <ShopReviews />
        </Card>
      </div>
    </section>
  );
};

export default ProductDetailPage;
