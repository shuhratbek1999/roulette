  import React, { useState } from "react";
  import "./index.style.scss";
  import avatar from "../../assets/swap-avatar.png";
  import avatarMini from "../../assets/avatar-mini.png";
  import { Link } from "react-router-dom";
  import { ROULETS_DATA } from "@/data/rouletsData";

  /* TABS */
  const TABS = [
    { key: "active", label: "Активные" },
    { key: "finished", label: "Прошедшие" },
    { key: "canceled", label: "Отменены" },
  ];

  // /* CARDS DATA */
  // const CARDS = [
  //   {
  //     id: 1,
  //     status: "active",
  //     shop: "Магазин “Прометей”",
  //     title: "Розыгрыш для постоянных покупателей",
  //     stateText: "Регистрация",
  //     stateColor: "green",
  //     date: "01.11.25 в 18:00",
  //     price: "Бесплатно",
  //     limit: "500 человек",
  //     prizes: Array(10).fill("Купон в нашем боте на 5 000 ₽"),
  //     members: 124,
  //   },
  //   {
  //     id: 2,
  //     status: "active",
  //     shop: "Магазин “Прометей”",
  //     title: "Розыгрыш для постоянных покупателей",
  //     stateText: "Регистрация",
  //     stateColor: "green",
  //     date: "12.12.25 в 22:00",
  //     price: "Бесплатно",
  //     limit: "100 человек",
  //     prizes: Array(10).fill("Купон в нашем боте на 5 000 ₽"),
  //     members: 100,
  //   },
  //   {
  //     id: 3,
  //     status: "finished",
  //     shop: "Магазин “Прометей”",
  //     title: "Розыгрыш для клиентов",
  //     stateText: "Завершён",
  //     stateColor: "orange",
  //     date: "01.10.25 в 18:00",
  //     price: "Бесплатно",
  //     limit: "500 человек",
  //     prizes: Array(5).fill("Купон на 3 000 ₽"),
  //     members: 89,
  //   },
  //   {
  //     id: 4,
  //     status: "canceled",
  //     shop: "Магазин “Прометей”",
  //     title: "Отменённый розыгрыш",
  //     stateText: "Отменён",
  //     stateColor: "red",
  //     date: "—",
  //     price: "Бесплатно",
  //     limit: "500 человек",
  //     prizes: Array(3).fill("Купон на 1 000 ₽"),
  //     members: 0,
  //   },
  // ];

  const RouletsCards = () => {
    const [activeTab, setActiveTab] = useState("active");
    const [openPrizes, setOpenPrizes] = useState({});

    const filteredCards = ROULETS_DATA.filter(
      (card) => card.status === activeTab
    );

    const togglePrizes = (id) => {
      setOpenPrizes((prev) => ({
        ...prev,
        [id]: !prev[id],
      }));
    };

    return (
      <div className="cards_content">
        <div className="tabs">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              className={activeTab === tab.key ? "active" : ""}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="cards">
          {filteredCards.map((card) => {
            const isOpen = openPrizes[card.id];
            const visiblePrizes = isOpen
              ? card.prizes
              : card.prizes.slice(0, 3);

            return (
              <div className="card" key={card.id}>
                {/* TOP */}
                <div className="top">
                  <img src={avatar} alt="Avatar" />
                  <div className="name">
                    <p>{card.shop}</p>
                    <span>Организатор розыгрыша</span>
                  </div>
                </div>

                {/* INFO */}
                <div className="boxs">
                  <Info label="Название" value={card.title} />
                  <Info
                    label="Статус"
                    value={card.stateText}
                    className={card.stateColor}
                  />
                  <Info label="Итоги розыгрыша" value={card.date} />
                  <Info label="Стоимость участия" value={card.price} />
                  <Info label="Лимит участников" value={card.limit} />
                </div>

                {/* PRIZES */}
                <div className="priz">
                  <span>Призы</span>
                  <div className="items">
                    {visiblePrizes.map((text, i) => (
                      <div className="item" key={i}>
                        <b>{i + 1}</b>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>

                  {card.prizes.length > 3 && (
                    <button onClick={() => togglePrizes(card.id)}>
                      {isOpen
                        ? "Скрыть призы"
                        : `И еще ${card.prizes.length - 3} призов`}
                    </button>
                  )}
                </div>

                {/* BOTTOM */}
                <div className="bottom">
                  <div className="top_avatar">
                    <img src={avatarMini} alt="" />
                    <img src={avatarMini} alt="" />
                    <img src={avatarMini} alt="" />
                    <button>+{card.members}</button>
                  </div>
                  <Link to={`/main/roulets/${card.id}`}>
                    Подробнее
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  /* COMPONENT ================== */
  const Info = ({ label, value, className }) => {
    return (
      <div className="box">
        <span>{label}</span>
        <p className={className}>{value}</p>
      </div>
    );
  };

  export default RouletsCards;
