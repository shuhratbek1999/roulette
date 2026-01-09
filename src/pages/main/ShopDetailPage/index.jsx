import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import shopService from "../../../services/api/shopService";
import "./index.style.scss";
import { Card, Spin, Alert } from "antd";
import ProductCard from "@/components/ProductCard";
import ShopRules from "./ShopRules";
import ShopReviews from "./ShopReviews";
import ShopBanner from "./ShopBanner";
import RouletsCards from "../../../components/RouletteCards";
import PageModal from "../../../components/PageModal";
import CustomSelect from "../../../components/CustomSelect";
import CustomInputTags from "../../../components/CustomInputTags";

const ShopDetailPage = () => {
  const { id } = useParams();
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [open, setOpen] = useState(false);
  const [focusState, setFocusState] = useState({});
  const [productTags, setProductTags] = useState([]);

  // Tabs
  const tabs = [
    {
      label: "Товары",
      component: <ProductCard shopId={id} />,
    },
    {
      label: "Отзывы",
      component: <ShopReviews shopId={id} />,
    },
    {
      label: "Правила",
      component: <ShopRules rules={shop?.rules} />,
    },
    {
      label: "Рулетки",
      component: <RouletsCards shopId={id} />,
    },
  ];

  // Form data
  const [formData, setFormData] = useState({
    productTags: [],
    city: "",
    district: "",
  });

  useEffect(() => {
    if (id) {
      fetchShopDetails();
    }
  }, [id]);

  const fetchShopDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await shopService.getShopById(id);

      if (data.status && data.shop) {
        setShop(data.shop);
      } else {
        setError(data.message || "Магазин маълумотларини олишда хато");
      }
    } catch (err) {
      console.error("Fetch shop error:", err);
      setError("Серверга уланишда муаммо");
    } finally {
      setLoading(false);
    }
  };

  /* HANDLERS */
  const handleFocus = (key) =>
    setFocusState((prev) => ({ ...prev, [key]: true }));

  const handleBlur = (key) =>
    setFocusState((prev) => ({ ...prev, [key]: false }));

  const handleFormChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  // Submit handler
  const handleSubmit = () => {
    setProductTags([]);
    setFormData({
      city: "",
      district: "",
    });
    setOpen(false);
  };

  const clearTab = () => {
    setProductTags([]);
    setFormData({
      city: "",
      district: "",
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
        <p>Юкланмоқда...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <Alert message="Хато" description={error} type="error" showIcon />
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="no-shop">
        <Alert
          message="Магазин топилмади"
          description="Узр, бу магазин мавжуд эмас ёки ўчирилган"
          type="warning"
          showIcon
        />
      </div>
    );
  }

  return (
    <section className="shop_detail">
      <div className="content_wrap">
        <ShopBanner
          banner={shop.banner}
          photo={shop.photo}
          shopName={shop.username}
          description={shop.short_description}
          statusText={shop.status_text}
          isStopped={shop.is_stopped}
        />

        <button className="filter_btn" onClick={() => setOpen(true)}>
          Фильтры
        </button>

        <Card className="content_card">
          <div className="shop_header">
            <h1>{shop.username}</h1>
            <div className="shop_meta">
              <span
                className={`status ${shop.is_stopped ? "stopped" : "active"}`}
              >
                {shop.status_text}
              </span>
            </div>
          </div>

          <div className="category_tabs">
            {tabs.map((tab, index) => (
              <button
                key={index}
                className={`tab ${activeTab === index ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="content">{tabs[activeTab].component}</div>
        </Card>
      </div>

      <PageModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        title="Фильтры"
        submitText="Сохранить"
        clearTab={{
          text: "Сбросить",
          onClick: clearTab,
        }}
      >
        <div className="filter_selects">
          <CustomInputTags
            label="Товары"
            value={productTags}
            onChange={setProductTags}
          />

          <CustomSelect
            label="Город"
            value={formData.city}
            focused={focusState.city}
            onChange={(v) => handleFormChange("city", v)}
            onFocus={() => handleFocus("city")}
            onBlur={() => handleBlur("city")}
            options={[
              { value: "barnaul", label: "Барнаул" },
              { value: "moscow", label: "Москва" },
            ]}
          />
          <CustomSelect
            label="Любой район"
            value={formData.district}
            focused={focusState.district}
            onChange={(v) => handleFormChange("district", v)}
            onFocus={() => handleFocus("district")}
            onBlur={() => handleBlur("district")}
            options={[
              { value: "industrial", label: "Индустриальный район" },
              { value: "industrial2", label: "Индустриальный 2" },
            ]}
          />
        </div>
      </PageModal>
    </section>
  );
};

export default ShopDetailPage;
