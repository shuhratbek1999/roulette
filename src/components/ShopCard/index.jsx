import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import shopService from "../../services/api/shopService";
import starIcon from "../../assets/star-filled.svg";
import xIcon from "../../assets/x-icon.svg";
import "./index.style.scss";

const getImageUrl = (uuid) => {
  if (!uuid) return null;

  if (uuid.startsWith("http")) {
    return uuid;
  }

  return `https://messenger-app.cc/kek/files/get?uuid=${uuid}`;
};

const ShopCard = () => {
  const [categories, setCategories] = useState(["Товар", "Город", "Район"]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      setLoading(true);
      const data = await shopService.getShopsList(50, 0);

      if (data.status && data.shops) {
        const formattedShops = data.shops.map((shop) => ({
          ...shop,
          bannerUrl: getImageUrl(shop.banner),
        }));
        setShops(formattedShops);
      }
    } catch (err) {
      console.error("Error fetching shops:", err);
      setError("Магазинларни юклашда хато");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = (index) => {
    setCategories((prev) => prev.filter((_, i) => i !== index));
  };

  const handleImageError = (e, fallbackSrc) => {
    if (e.target.src !== fallbackSrc) {
      e.target.src = fallbackSrc;
    }
  };

  if (loading) {
    return (
      <div className="shop_cards">
        <div className="loading">Юкланмоқда...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="shop_cards">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="shop_cards">
      <div className="category_list">
        {categories.map((item, index) => (
          <button key={index}>
            {item}
            <span
              style={{ cursor: "pointer", marginLeft: "5px" }}
              onClick={() => handleDeleteCategory(index)}
            >
              <img src={xIcon} alt="X icon" />
            </span>
          </button>
        ))}
      </div>

      <div className="cards">
        {shops.map((shop) => (
          <Link to={`/main/shop/${shop.id}`} className="card" key={shop.id}>
            <img
              src={shop.bannerUrl || "https://via.placeholder.com/300x200"}
              alt="market avatar"
              className="avatar"
              onError={(e) =>
                handleImageError(e, "https://via.placeholder.com/300x200")
              }
            />

            <div className="info">
              <h4>{shop.username}</h4>
              <p>{shop.short_description || "Тавсиф мавжуд эмас"}</p>
              <div className="rating">
                <img src={starIcon} alt="Star icon" />
                <b>{shop.status_text}</b>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopCard;
