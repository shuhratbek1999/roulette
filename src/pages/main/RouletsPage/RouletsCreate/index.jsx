import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  DatePicker,
  Input,
  Button,
  ConfigProvider,
} from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import locale from "antd/locale/ru_RU";

import "./index.style.scss";
import caretLeft from "@/assets/caret-left.svg";
import CustomSelect from "../../../../components/CustomSelect";

const { TextArea } = Input;

dayjs.locale("ru");

const RouletsCreatePage = () => {
  const navigate = useNavigate();

  /* -------------------- STATE -------------------- */
  const [formData, setFormData] = useState({
    shop: "",
    startDate: null,
    resultsDate: null,
    participationCost: "",
    participantLimit: "",
  });

  const [prizes, setPrizes] = useState([{ id: 1, prize: "" }]);
  const [conditions, setConditions] = useState([{ id: 1, text: "" }]);
  const [focusState, setFocusState] = useState({});

  /* -------------------- FOCUS -------------------- */
  const handleFocus = (key) => {
    setFocusState((prev) => ({ ...prev, [key]: true }));
  };

  const handleBlur = (key) => {
    setFocusState((prev) => ({ ...prev, [key]: false }));
  };

  /* -------------------- FORM -------------------- */
  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  /* -------------------- PRIZES -------------------- */
  const handleAddPrize = () => {
    setPrizes((prev) => [...prev, { id: Date.now(), prize: "" }]);
  };

  const handleRemovePrize = () => {
    if (prizes.length > 1) {
      setPrizes((prev) => prev.slice(0, -1));
    }
  };

  const handlePrizeChange = (id, value) => {
    setPrizes((prev) =>
      prev.map((p) => (p.id === id ? { ...p, prize: value } : p))
    );
  };

  /* -------------------- CONDITIONS -------------------- */
  const handleAddCondition = () => {
    setConditions((prev) => [...prev, { id: Date.now(), text: "" }]);
  };

  const handleRemoveCondition = () => {
    if (conditions.length > 1) {
      setConditions((prev) => prev.slice(0, -1));
    }
  };

  const handleConditionChange = (id, value) => {
    setConditions((prev) =>
      prev.map((c) => (c.id === id ? { ...c, text: value } : c))
    );
  };

  /* -------------------- SUBMIT -------------------- */
  const handleSubmit = () => {
    const data = {
      ...formData,
      prizes: prizes.filter((p) => p.prize.trim()),
      conditions: conditions.filter((c) => c.text.trim()),
    };

    console.log("SUBMIT DATA:", data);
  };

  /* -------------------- OPTIONS -------------------- */
  const SHOP_OPTIONS = [
    { value: "dk", label: "Дом Культуры" },
    { value: "youth", label: "Юность" },
    { value: "midas", label: "MIDAS" },
  ];

  const COST_OPTIONS = [
    { value: "free", label: "Бесплатно" },
    { value: "paid", label: "Платно" },
  ];

  const LIMIT_OPTIONS = [
    { value: "unlimited", label: "Без ограничений" },
    { value: "limited", label: "С ограничением" },
  ];

  /* -------------------- RENDER -------------------- */
  return (
    <ConfigProvider locale={locale}>
      <section className="roulets_detail">
        <div className="content_wrap">
          <Card className="content_card">
            {/* HEADER */}
            <div className="prev_page">
              <button className="back_button" onClick={() => navigate(-1)}>
                <img src={caretLeft} alt="back" />
                Назад
              </button>
              <h1>Создание рулетки</h1>
            </div>

            <div className="form_container">
              {/* ОСНОВНАЯ ИНФОРМАЦИЯ */}
              <div className="form_section">
                <h3 className="section_title">Основная информация</h3>

                <CustomSelect
                  label="Магазин организующий рулетку"
                  value={formData.shop}
                  focused={focusState.shop}
                  onChange={(v) => handleFormChange("shop", v)}
                  onFocus={() => handleFocus("shop")}
                  onBlur={() => handleBlur("shop")}
                  options={SHOP_OPTIONS}
                />

                {/* START DATE */}
                <div className="form_group floating_label_wrapper">
                  <label className={`floating_label ${formData.startDate || focusState.startDate ? 'active' : ''}`}>
                    Дата начала
                  </label>
                  <DatePicker
                    className="custom_datepicker"
                    value={formData.startDate}
                    onChange={(date) => handleFormChange("startDate", date)}
                    onFocus={() => handleFocus('startDate')}
                    onBlur={() => handleBlur('startDate')}
                    format="DD.MM.YYYY"
                    suffixIcon={<span className="select_arrow"></span>}
                  />
                </div>

                {/* RESULTS DATE */}
                <div className="form_group floating_label_wrapper">
                  <label className={`floating_label ${formData.resultsDate || focusState.resultsDate ? 'active' : ''}`}>
                    Дата результатов
                  </label>
                  <DatePicker
                    className="custom_datepicker"
                    value={formData.resultsDate}
                    onChange={(date) => handleFormChange("resultsDate", date)}
                    onFocus={() => handleFocus('resultsDate')}
                    onBlur={() => handleBlur('resultsDate')}
                    format="DD.MM.YYYY"
                    suffixIcon={<span className="select_arrow"></span>}
                  />
                </div>

                <CustomSelect
                  label="Стоимость участия"
                  value={formData.participationCost}
                  focused={focusState.participationCost}
                  onChange={(v) =>
                    handleFormChange("participationCost", v)
                  }
                  onFocus={() => handleFocus("participationCost")}
                  onBlur={() => handleBlur("participationCost")}
                  options={COST_OPTIONS}
                />

                <CustomSelect
                  label="Лимит участников"
                  value={formData.participantLimit}
                  focused={focusState.participantLimit}
                  onChange={(v) =>
                    handleFormChange("participantLimit", v)
                  }
                  onFocus={() => handleFocus("participantLimit")}
                  onBlur={() => handleBlur("participantLimit")}
                  options={LIMIT_OPTIONS}
                />
              </div>

              {/* PRIZES */}
              <div className="form_section">
                <h3 className="section_title">Призы</h3>

                {prizes.map((item, index) => {
                  const key = `prize_${item.id}`;
                  return (
                    <div
                      key={item.id}
                      className="form_group floating_label_wrapper"
                    >
                      <label
                        className={`floating_label ${
                          item.prize || focusState[key] ? "active" : ""
                        }`}
                      >
                        {index + 1} место
                      </label>
                      <Input
                        className="custom_input"
                        value={item.prize}
                        onFocus={() => handleFocus(key)}
                        onBlur={() => handleBlur(key)}
                        onChange={(e) =>
                          handlePrizeChange(item.id, e.target.value)
                        }
                      />
                    </div>
                  );
                })}

                <div className="action_buttons">
                  <button className="add_button" onClick={handleAddPrize}>
                    <PlusOutlined /> Добавить
                  </button>
                  {prizes.length > 1 && (
                    <button
                      className="remove_button"
                      onClick={handleRemovePrize}
                    >
                      <MinusOutlined /> Убрать
                    </button>
                  )}
                </div>
              </div>

              {/* CONDITIONS */}
              <div className="form_section">
                <h3 className="section_title">Условия</h3>

                {conditions.map((item, index) => {
                  const key = `condition_${item.id}`;
                  return (
                    <div
                      key={item.id}
                      className="form_group floating_label_wrapper"
                    >
                      <label
                        className={`floating_label ${
                          item.text || focusState[key] ? "active" : ""
                        }`}
                      >
                        {index + 1} условие
                      </label>
                      <TextArea
                        className="custom_textarea"
                        value={item.text}
                        onFocus={() => handleFocus(key)}
                        onBlur={() => handleBlur(key)}
                        onChange={(e) =>
                          handleConditionChange(item.id, e.target.value)
                        }
                        maxLength={200}
                        showCount
                        autoSize={{ minRows: 2, maxRows: 6 }}
                      />
                    </div>
                  );
                })}

                <div className="action_buttons">
                  <button
                    className="add_button"
                    onClick={handleAddCondition}
                  >
                    <PlusOutlined /> Добавить
                  </button>
                  {conditions.length > 1 && (
                    <button
                      className="remove_button"
                      onClick={handleRemoveCondition}
                    >
                      <MinusOutlined /> Убрать
                    </button>
                  )}
                </div>
              </div>

              {/* SUBMIT */}
              <Button
                type="primary"
                size="large"
                className="submit_button"
                onClick={handleSubmit}
              >
                Отправить заявку на создание рулетки
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </ConfigProvider>
  );
};

export default RouletsCreatePage;