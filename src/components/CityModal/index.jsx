import React, { useEffect, useState } from "react";
import "./index.style.scss";
import searchIcon from "@/assets/search.svg";
import jwtAxios from "@/auth/jwt-api";

const CityModal = ({ isOpen, onClose, onSelectCity, currentCityId }) => {
  const [cities, setCities] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  /* ---------------- FETCH CITIES ---------------- */
  const fetchCities = async () => {
    try {
      setLoading(true);
      const res = await jwtAxios.get("/cities/list");
      if (res.data?.status) {
        setCities(res.data.cities || []);
      }
    } catch (err) {
      console.error("Cities fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && cities.length === 0) {
      fetchCities();
    }
  }, [isOpen]);

  /* ---------------- SHOW ANIMATION ---------------- */
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShow(true), 10);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCitySelect = (city) => {
    onSelectCity(city); // 👈 FULL OBJECT (id, name, region, time_offset)
    onClose();
  };

  return (
    <section className={`city_modal ${show ? "show" : ""}`} onClick={onClose}>
      <div className="container">
        <div
          className="city_modal__content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ---------------- HEADER ---------------- */}
          <div className="city_modal__header">
            <div style={{ width: 10 }} />
            <h4>Выберите ваш город</h4>
            <button className="close_btn" onClick={onClose}>✕</button>
          </div>

          {/* ---------------- BODY ---------------- */}
          <div className="city_modal__body">
            <div className="search_wrap">
              <label htmlFor="search">
                <img src={searchIcon} alt="search" />
              </label>
              <input
                id="search"
                type="search"
                placeholder="Поиск города"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="city_list">
              {loading && <p className="loading">Загрузка...</p>}

              {!loading && filteredCities.length === 0 && (
                <p className="empty">Город не найден</p>
              )}

              {!loading &&
                filteredCities.map((city) => (
                  <button
                    key={city.id}
                    className={`city_item ${currentCityId === city.id ? "active" : ""}`}
                    onClick={() => handleCitySelect(city)}
                  >
                    <b>{city.name}</b>
                    <span>{city.region}</span>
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
