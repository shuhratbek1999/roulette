import React, { useState, useEffect } from "react";
import "./index.style.scss";
import searchIcon from "@/assets/search.svg";

const CityModal = ({ isOpen, onClose, onSelectCity, currentCity }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [show, setShow] = useState(false);

  const cities = [
    "Тверь",
    "Москва",
    "Санкт-Петербург",
    "Новосибирск",
    "Екатеринбург",
    "Казань",
    "Абакан",
    "Абинск",
    "Агата",
    "Агинское",
    "Адлер",
    "Адыгейск",
  ];

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCitySelect = (city) => {
    onSelectCity(city);
    onClose();
  };

  // show class add
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShow(true), 10);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <section className={`city_modal ${show ? "show" : ""}`} onClick={onClose}>
      <div className="container">
        <div
          className="city_modal__content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* HEADER */}
          <div className="city_modal__header">
            <div style={{ width: "10px" }}></div>
            <h4>Выберите ваш город</h4>
            <button className="close_btn" onClick={onClose}>
              ✕
            </button>
          </div>

          {/* BODY */}
          <div className="city_modal__body">
            <div className="search_wrap">
              <label htmlFor="search">
                <img src={searchIcon} alt="search icon" />
              </label>
              <input
                type="search"
                placeholder="Поиск"
                id="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="city_list">
              {filteredCities.map((city) => (
                <button key={city} onClick={() => handleCitySelect(city)}>
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityModal;
