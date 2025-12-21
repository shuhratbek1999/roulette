import React from "react";
import "./index.style.scss";

const PageModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitText = "Участвовать",
  closeText = "Назад",
}) => {
  if (!isOpen) return null;

  return (
    <section className="page_modal" onClick={onClose}>
      <div
        className="page_modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="page_modal__header">
          <div style={{ width: "10px" }}></div>
          <h3>{title}</h3>
          <button className="close_btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="page_modal__body">{children}</div>

        {/* FOOTER */}
        <div className="page_modal__footer">
          <button className="btn submit" onClick={onSubmit}>
            {submitText}
          </button>
          <button className="btn cancel" onClick={onClose}>
            {closeText}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PageModal;
