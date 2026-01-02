import React, { useState, useMemo } from "react";
import "./index.style.scss";
import { Card } from "antd";
import CustomSelect from "../../../../components/CustomSelect";

import building from "../../../../assets/building.svg";
import tree from "../../../../assets/tree-2.svg";
import puzzle from "../../../../assets/puzzle.svg";
import cart from "../../../../assets/cart.svg";

const ShopBasket = () => {
  /* STATE */
  const [activeTab, setActiveTab] = useState("instant");

  const [focusState, setFocusState] = useState({});
  const [formData, setFormData] = useState({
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

  /* ITEMS DATA */
  const ITEMS = [
    {
      id: 1,
      title:
        "Барнаул (Алтайский край): 🏙 Лемана про на Павловском ⚠️ Очень вкусное классное печенье",
      city: "barnaul",
      cityLabel: "Барнаул",
      district: "industrial",
      districtLabel: "Индустриальный район",
      type: "Прикоп",
      weight: "3.0г",
      priceRub: "7990₽",
      priceBtc: "0.00113695 BTC",
    },
    {
      id: 2,
      title:
        "Москва: 🏙 Центр ⚠️ Отличное качество",
      city: "moscow",
      cityLabel: "Москва",
      district: "industrial2",
      districtLabel: "Индустриальный 2",
      type: "Прикоп",
      weight: "2.5г",
      priceRub: "6990₽",
      priceBtc: "0.00093695 BTC",
    },
    {
      id: 3,
      title:
        "Барнаул (Алтайский край): 🏙 Лемана про ⚠️ Хит продаж",
      city: "barnaul",
      cityLabel: "Барнаул",
      district: "industrial",
      districtLabel: "Индустриальный район",
      type: "Прикоп",
      weight: "1.5г",
      priceRub: "4990₽",
      priceBtc: "0.00063695 BTC",
    },
  ];

  /* FILTER */
  const filteredItems = useMemo(() => {
    return ITEMS.filter((item) => {
      if (formData.city && item.city !== formData.city) return false;
      if (formData.district && item.district !== formData.district) return false;
      return true;
    });
  }, [formData.city, formData.district]);

  /* RENDER */
  return (
    <Card className="content_card bg-none">
      <div className="shop_basket">
        {/* TABS */}
        <div className="basket_tab">
          <button
            className={activeTab === "instant" ? "active" : ""}
            onClick={() => setActiveTab("instant")}
          >
            Моментальный
          </button>
          <button
            className={activeTab === "preorder" ? "active" : ""}
            onClick={() => setActiveTab("preorder")}
          >
            Предзаказ
          </button>
        </div>
        
        {/* INSTANT */}
        {activeTab === "instant" && (
          <div className="basket_wrap active">
            {/* SELECTS */}
            <div className="basket_selects">
              <div className="basket_select">
                <img src={building} alt="" className="icon" />
                <CustomSelect
                  label="Город"
                  value={formData.city}
                  focused={focusState.city}
                  onChange={(v) => handleFormChange("city", v)}
                  onFocus={() => handleFocus("city")}
                  onBlur={() => handleBlur("city")}
                  options={CITY_OPTIONS}
                />
              </div>

              <div className="basket_select">
                <img src={tree} alt="" className="icon" />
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
            </div>

            {/* ITEMS */}
            <div className="items">
              {filteredItems.length === 0 ? (
                <p className="no-data">Ничего не найдено...</p>
              ) : (
                filteredItems.map((item) => (
                  <div key={item.id} className="item">
                    <h4>{item.title}</h4>

                    <div className="conten">
                      <div className="boxs">
                        <div className="box">
                          <img src={building} alt="" />
                          <span>{item.cityLabel}</span>
                        </div>
                        <div className="box">
                          <img src={tree} alt="" />
                          <span>{item.districtLabel}</span>
                        </div>
                        <div className="box">
                          <img src={puzzle} alt="" />
                          <span>{item.type}</span>
                        </div>
                      </div>

                      <button className="basket_btn">
                        <p>{item.weight}</p>
                        <div className="btn_info">
                          <b>
                            <img src={cart} alt="" /> {item.priceRub}
                          </b>
                          <span>{item.priceBtc}</span>
                        </div>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* PREORDER */}
        {activeTab === "preorder" && (
          <div className="basket_wrap active">
            <p className="no-data">Ничего не найдено...</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ShopBasket;
