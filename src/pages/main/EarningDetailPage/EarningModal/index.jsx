import React from "react";
import "./index.style.scss";

const EarningModal = ({ onClose }) => {
  return (
    <section className="earning_modal" onClick={onClose}>
      <div className="content_wrap" onClick={(e) => e.stopPropagation()}>
        <form>
          <h3>Отправить созданного бота</h3>

          <div className="inp_group">
            <input placeholder="Логин бота (формата @botname)" />
            <input placeholder="API ключ бота" />
          </div>

          <div className="tabs">
            <button type="submit" className="submit">
              Отправить
            </button>

            <button
              type="button"
              className="back"
              onClick={onClose}
            >
              Назад
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default EarningModal;
