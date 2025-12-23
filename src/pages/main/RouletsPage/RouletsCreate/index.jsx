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











// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Card, Select, DatePicker, Input, Button, ConfigProvider } from "antd";
// import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
// import dayjs from "dayjs";
// import 'dayjs/locale/ru';
// import locale from 'antd/locale/ru_RU';
// import "./index.style.scss";
// import caretLeft from "@/assets/caret-left.svg";
// import caretdown from "@/assets/caret-down.svg";

// const { TextArea } = Input;

// dayjs.locale('ru');

// const RouletsCreatePage = () => {
//   const navigate = useNavigate();

//   // Form state
//   const [formData, setFormData] = useState({
//     shop: "",
//     startDate: null,
//     endDate: null,
//     resultsDate: null,
//     plotOwnership: "",
//     participantLimit: null,
//   });

//   const [prizes, setPrizes] = useState([{ id: 1, place: 1, prize: "" }]);
//   const [conditions, setConditions] = useState([{ id: 1, text: "" }]);
  
//   // Focus state for floating labels
//   const [focusState, setFocusState] = useState({});

//   // Handlers
//   const handleFormChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleFocus = (field) => {
//     setFocusState((prev) => ({ ...prev, [field]: true }));
//   };

//   const handleBlur = (field) => {
//     setFocusState((prev) => ({ ...prev, [field]: false }));
//   };

//   const handleAddPrize = () => {
//     const newId =
//       prizes.length > 0 ? Math.max(...prizes.map((p) => p.id)) + 1 : 1;
//     setPrizes([...prizes, { id: newId, place: prizes.length + 1, prize: "" }]);
//   };

//   const handleRemovePrize = (id) => {
//     if (prizes.length > 1) {
//       setPrizes(prizes.filter((p) => p.id !== id));
//     }
//   };

//   const handlePrizeChange = (id, value) => {
//     setPrizes(prizes.map((p) => (p.id === id ? { ...p, prize: value } : p)));
//   };

//   const handlePrizeFocus = (id) => {
//     setFocusState((prev) => ({ ...prev, [`prize_${id}`]: true }));
//   };

//   const handlePrizeBlur = (id) => {
//     setFocusState((prev) => ({ ...prev, [`prize_${id}`]: false }));
//   };

//   const handleAddCondition = () => {
//     const newId =
//       conditions.length > 0 ? Math.max(...conditions.map((c) => c.id)) + 1 : 1;
//     setConditions([...conditions, { id: newId, text: "" }]);
//   };

//   const handleRemoveCondition = (id) => {
//     if (conditions.length > 1) {
//       setConditions(conditions.filter((c) => c.id !== id));
//     }
//   };

//   const handleConditionChange = (id, value) => {
//     setConditions(
//       conditions.map((c) => (c.id === id ? { ...c, text: value } : c))
//     );
//   };

//   const handleConditionFocus = (id) => {
//     setFocusState((prev) => ({ ...prev, [`condition_${id}`]: true }));
//   };

//   const handleConditionBlur = (id) => {
//     setFocusState((prev) => ({ ...prev, [`condition_${id}`]: false }));
//   };

//   const handleSubmit = () => {
//     const submitData = {
//       ...formData,
//       prizes: prizes.filter((p) => p.prize.trim() !== ""),
//       conditions: conditions.filter((c) => c.text.trim() !== ""),
//     };

//     console.log("Submitting data:", submitData);
//   };

//   return (
//     <ConfigProvider locale={locale}>
//       <section className="roulets_detail">
//         <div className="content_wrap">
//           <Card className="content_card">
//             {/* TOP */}
//             <div className="prev_page">
//               <button onClick={() => navigate(-1)} className="back_button">
//                 <img src={caretLeft} alt="" />
//                 Назад
//               </button>
//               <h1>Создание рулетки</h1>
//             </div>

//             {/* FORM */}
//             <div className="form_container">
//               {/* Основная информация */}
//               <div className="form_section">
//                 <h3 className="section_title">Основная информация</h3>

//                 <div className="form_group floating_label_wrapper">
//                   <label className={`floating_label ${formData.option || focusState.option ? 'active' : ''}`}>
//                     Магазин организующий рулетку
//                   </label>
//                   <Select
//                     className="custom_select"
//                     value={formData.option || undefined}
//                     onChange={(value) => handleFormChange("option", value)}
//                     onFocus={() => handleFocus('option')}
//                     onBlur={() => handleBlur('option')}
//                     suffixIcon={
//                       <span className="select_arrow">
//                         <img src={caretdown} alt="Arrow down" />
//                       </span>
//                     }
//                     options={[
//                       { value: "option1", label: "Дом Культуры" },
//                       { value: "option2", label: "Юность" },
//                       { value: "option3", label: "MIDAS" },
//                     ]}
//                   />
//                 </div>

                // <div className="form_group floating_label_wrapper">
                //   <label className={`floating_label ${formData.startDate || focusState.startDate ? 'active' : ''}`}>
                //     Дата начала
                //   </label>
                //   <DatePicker
                //     className="custom_datepicker"
                //     value={formData.startDate}
                //     onChange={(date) => handleFormChange("startDate", date)}
                //     onFocus={() => handleFocus('startDate')}
                //     onBlur={() => handleBlur('startDate')}
                //     format="DD.MM.YYYY"
                //     suffixIcon={<span className="select_arrow"></span>}
                //   />
                // </div>

                // <div className="form_group floating_label_wrapper">
                //   <label className={`floating_label ${formData.resultsDate || focusState.resultsDate ? 'active' : ''}`}>
                //     Дата результатов
                //   </label>
                //   <DatePicker
                //     className="custom_datepicker"
                //     value={formData.resultsDate}
                //     onChange={(date) => handleFormChange("resultsDate", date)}
                //     onFocus={() => handleFocus('resultsDate')}
                //     onBlur={() => handleBlur('resultsDate')}
                //     format="DD.MM.YYYY"
                //     suffixIcon={<span className="select_arrow"></span>}
                //   />
                // </div>

//                 <div className="form_group floating_label_wrapper">
//                   <label className={`floating_label ${formData.participationCost || focusState.participationCost ? 'active' : ''}`}>
//                     Стоимость участия
//                   </label>
//                   <Select
//                     className="custom_select"
//                     value={formData.participationCost || undefined}
//                     onChange={(value) => handleFormChange("participationCost", value)}
//                     onFocus={() => handleFocus('participationCost')}
//                     onBlur={() => handleBlur('participationCost')}
//                     suffixIcon={
//                       <span className="select_arrow">
//                         <img src={caretdown} alt="Arrow down" />
//                       </span>
//                     }
//                     options={[
//                       { value: "midas1", label: "MIDAS 1" },
//                       { value: "midas2", label: "MIDAS 2" },
//                     ]}
//                   />
//                 </div>

//                 <div className="form_group floating_label_wrapper">
//                   <label className={`floating_label ${formData.plotOwnership || focusState.plotOwnership ? 'active' : ''}`}>
//                     Лимит участников
//                   </label>
//                   <Select
//                     className="custom_select"
//                     value={formData.plotOwnership || undefined}
//                     onChange={(value) => handleFormChange("plotOwnership", value)}
//                     onFocus={() => handleFocus('plotOwnership')}
//                     onBlur={() => handleBlur('plotOwnership')}
//                     suffixIcon={
//                       <span className="select_arrow">
//                         <img src={caretdown} alt="Arrow down" />
//                       </span>
//                     }
//                     options={[
//                       { value: "owned", label: "Собственный" },
//                       { value: "rented", label: "Арендованный" },
//                     ]}
//                   />
//                 </div>
//               </div>

//               {/* Призы */}
//               <div className="form_section">
//                 <h3 className="section_title">Призы</h3>

//                 {prizes.map((prize, index) => (
//                   <div key={prize.id} className="prize_item floating_label_wrapper">
//                     <label className={`floating_label ${prize.prize || focusState[`prize_${prize.id}`] ? 'active' : ''}`}>
//                       {index + 1} место
//                     </label>
//                     <Input
//                       className="custom_input"
//                       value={prize.prize}
//                       onChange={(e) =>
//                         handlePrizeChange(prize.id, e.target.value)
//                       }
//                       onFocus={() => handlePrizeFocus(prize.id)}
//                       onBlur={() => handlePrizeBlur(prize.id)}
//                     />
//                   </div>
//                 ))}

//                 <div className="action_buttons">
//                   <button className="add_button" onClick={handleAddPrize}>
//                     <PlusOutlined /> Добавить
//                   </button>
//                   {prizes.length > 1 && (
//                     <button
//                       className="remove_button"
//                       onClick={() =>
//                         handleRemovePrize(prizes[prizes.length - 1].id)
//                       }
//                     >
//                       <MinusOutlined /> Убрать
//                     </button>
//                   )}
//                 </div>
//               </div>

//               {/* Условия */}
//               <div className="form_section">
//                 <h3 className="section_title">Условия</h3>
//                 <p className="section_description">
//                   Чтобы в текст вставить ссылку - текст поместите в [], а ссылку в
//                   () без пробелов. Пример: Запустить бот
//                   [Roulette](t.me/roulette_bot)
//                 </p>

//                 {conditions.map((condition, index) => (
//                   <div key={condition.id} className="condition_item floating_label_wrapper">
//                     <label className={`floating_label ${condition.text || focusState[`condition_${condition.id}`] ? 'active' : ''}`}>
//                       {index + 1} условие
//                     </label>
//                     <TextArea
//                       className="custom_textarea"
//                       value={condition.text}
//                       onChange={(e) =>
//                         handleConditionChange(condition.id, e.target.value)
//                       }
//                       onFocus={() => handleConditionFocus(condition.id)}
//                       onBlur={() => handleConditionBlur(condition.id)}
//                       maxLength={200}
//                       showCount
//                       autoSize={{ minRows: 2, maxRows: 10 }}
//                     />
//                   </div>
//                 ))}

//                 <div className="action_buttons">
//                   <button className="add_button" onClick={handleAddCondition}>
//                     <PlusOutlined /> Добавить
//                   </button>
//                   {conditions.length > 1 && (
//                     <button
//                       className="remove_button"
//                       onClick={() =>
//                         handleRemoveCondition(
//                           conditions[conditions.length - 1].id
//                         )
//                       }
//                     >
//                       <MinusOutlined /> Убрать
//                     </button>
//                   )}
//                 </div>
//               </div>

//               {/* Submit Button */}
//               <Button
//                 type="primary"
//                 className="submit_button"
//                 onClick={handleSubmit}
//                 size="large"
//               >
//                 Отправить заявку на создание рулетки
//               </Button>
//             </div>
//           </Card>
//         </div>
//       </section>
//     </ConfigProvider>
//   );
// };

// export default RouletsCreatePage;