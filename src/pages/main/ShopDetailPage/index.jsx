import React, { useState } from "react";
import "./index.style.scss";
import { Card } from "antd";
import ProductCard from "@/components/ProductCard";
import ShopRules from "./ShopRules";
import ShopReviews from "./ShopReviews";
import ShopBanner from "./ShopBanner";
import RouletsCards from "../../../components/RouletteCards";
import PageModal from "../../../components/PageModal";
import CustomSelect from "../../../components/CustomSelect";
import CustomInputTags from "../../../components/CustomInputTags";

const ShopDetailPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [open, setOpen] = useState(false);
  const [focusState, setFocusState] = useState({});
  const [productTags, setProductTags] = useState([]);

  // Tabs
  const tabs = [
    { label: "Товары", component: <ProductCard /> },
    { label: "Отзывы", component: <ShopReviews /> },
    { label: "Правила", component: <ShopRules /> },
    { label: "Рулетки", component: <RouletsCards /> },
  ];

  // Form data
  const [formData, setFormData] = useState({
    productTags: [],
    city: "",
    district: "",
  });

  /* HANDLERS */
  const handleFocus = (key) =>
    setFocusState((prev) => ({ ...prev, [key]: true }));

  const handleBlur = (key) =>
    setFocusState((prev) => ({ ...prev, [key]: false }));

  const handleFormChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));


  /* SELECT OPTIONS */
  const CITY_OPTIONS = [
    { value: "barnaul", label: "Барнаул" },
    { value: "moscow", label: "Москва" },
  ];

  const DISTRICT_OPTIONS = [
    { value: "industrial", label: "Индустриальный район" },
    { value: "industrial2", label: "Индустриальный 2" },
  ];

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

  return (
    <section className="shop_detail">
      <div className="content_wrap">
        <ShopBanner />
        <button className="filter_btn" onClick={() => setOpen(true)}>Фильтры</button>
        <Card className="content_card">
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
          <div className="content">
            {tabs[activeTab].component}
          </div>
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
            options={CITY_OPTIONS}
          />
          <CustomSelect
            label="Любой район"
            value={formData.district}
            focused={focusState.district}
            onChange={(v) => handleFormChange("district", v)}
            onFocus={() => handleFocus("district")}
            onBlur={() => handleBlur("district")}
            options={DISTRICT_OPTIONS}
          />
        </div>
      </PageModal>
    </section>
  );
};

export default ShopDetailPage;
