import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Card } from "antd";
import "./index.style.scss";
import PageModal from "@/components/PageModal";
import caretLeft from "../../../assets/caret-left.svg";
import caretRight from "../../../assets/caret-right.svg";
import avatar from "../../../assets/swap-avatar.png";
import avatarMini from "../../../assets/avatar-mini.png";
import copyIcon from "../../../assets/copy-icon.svg";
import diceIcon from "../../../assets/dice.svg";

import { ROULETS_DATA } from "../../../data/rouletsData";
import CopyModal from "../../../components/CopyModal";

const RoultsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [open, setOpen] = useState(false);

  // handleCopy
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        "00000000000000000001dadc79b4d35dc228fc7dd225797cd51373c1ab77ed39"
      );
      setShowCopyModal(true);

      setTimeout(() => {
        setShowCopyModal(false);
      }, 2000);
    } catch (err) {
      console.error("Copy error:", err);
    }
  };

  // handleSubmit
  const handleSubmit = () => {
    setOpen(false);
    navigate("/main/roulets/create");
  };

  // Get item
  const item = ROULETS_DATA.find((el) => el.id === Number(id));

  if (!item) {
    return <h2>Розыгрыш не найден</h2>;
  }

  return (
    <section className="roulets_detail">
      <div className="content_wrap">
        <Card className="content_card">
          {/* TOP */}
          <div className="prev_page">
            <button onClick={() => navigate(-1)}>
              <img src={caretLeft} alt="" />
              Назад
            </button>
            <h1>Рулетка “{item.title}”</h1>
          </div>

          <div className="detail_body">
            {/* LEFT */}
            <div className="left">
              <Link to="" className="winners_link">
                <div className="title">
                  <div className="icon">
                    <img src={diceIcon} alt="Dice icon" />
                  </div>
                  <h4>Как выбираются победители?</h4>
                </div>
                <img src={caretRight} alt="Caret right" />
              </Link>
              <div className="card">
                {/* TOP */}
                <div className="card_top">
                  <img src={avatar} alt="Avatar" />
                  <div className="name">
                    <p>{item.shop}</p>
                    <span>Организатор розыгрыша</span>
                  </div>
                </div>

                {/* INFO */}
                <div className="boxs">
                  <Info label="Название" value={item.title} />
                  <Info
                    label="Статус"
                    value={item.stateText}
                    className={item.stateColor}
                  />
                  <Info label="Итоги розыгрыша" value={item.date} />
                  <Info label="Стоимость участия" value={item.price} />
                  <Info label="Лимит участников" value={item.limit} />
                </div>

                {/* PRIZES */}
                <div className="priz">
                  <span>Призы</span>
                  <div className="items">
                    {item.prizes.map((text, i) => (
                      <div className="item" key={i}>
                        <b>{i + 1}</b>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="conditions">
                  <span>Условия</span>
                  <ul>
                    <li>
                      Запустить бота <Link to={""}>MIDAS Bot</Link>{" "}
                    </li>
                    <li>
                      Подписаться на <Link to={""}>MIDAS Отзывы</Link>{" "}
                    </li>
                    <li>Нажать кнопку “Участвую”</li>
                  </ul>
                </div>

                {item.status === "finished" && (
                  <div className="hash">
                    <p>Хэш последнего BTC блока на момент розышрыша</p>
                    <div className="hash_wrap">
                      <span>
                        00000000000000000001dadc79b4d35dc228fc7dd225797cd51373c1ab77ed39
                      </span>
                      <button className="copy_btn" onClick={handleCopy}>
                        <img src={copyIcon} alt="Copy icon" />
                      </button>
                    </div>
                  </div>
                )}

                {/* BOTTOM */}
                <div className="bottom">
                  <div className="top_avatar">
                    <img src={avatarMini} alt="" />
                    <img src={avatarMini} alt="" />
                    <img src={avatarMini} alt="" />
                    <button>+{item.members}</button>
                  </div>
                  <button onClick={() => setOpen(true)}>Участвовать</button>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="right">
              <h4>Участники</h4>
              <ul>
                {item.participants.map((name, i) => (
                  <li key={i}>
                    <div className="info">
                      <img src={avatarMini} alt="" />
                      <div className="name">
                        <span>{name}</span>
                        <p>{item.date}</p>
                      </div>
                    </div>
                    <b>#{i + 1}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {showCopyModal && <CopyModal />}

      <PageModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        title="Принять участие в рулетки?"
        submitText="Участвовать"
        closeText="Назад"
      >
        <div className="modal_texts">
          <p>
            Вы планируете принять участие в рулетке “{item.title}” от магазина “
            {item.shop}”.
          </p>
          <p>
            Стоимость участия: <span>{item.price}</span>
          </p>
          <p>
            Максимальное количество участников: <span>{item.limit}</span>
          </p>
        </div>
      </PageModal>
    </section>
  );
};

/* INFO COMPONENT */
const Info = ({ label, value, className }) => (
  <div className="box">
    <span>{label}</span>
    <p className={className}>{value}</p>
  </div>
);

export default RoultsDetailPage;
