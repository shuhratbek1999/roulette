import React, { useEffect, useState } from "react";
import "./index.style.scss";

const PageModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  submitText,
  closeText,
  clearTab,
}) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setShow(true), 10);
      return () => clearTimeout(timer);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const showFooter = submitText || closeText;

  return (
    <section
      className={`page_modal ${show ? "show" : ""}`}
      onClick={onClose}
    >
      <div
        className="page_modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="page_modal__header">
          {clearTab && (
            <button className="clear_tab" onClick={clearTab.onClick}>
              {clearTab.text}
            </button>
          )}
          <h3>{title}</h3>
          <button className="close_btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="page_modal__body">{children}</div>

        {/* FOOTER */}
        {showFooter && (
          <div className="page_modal__footer">
            {submitText && (
              <button className="btn submit" onClick={onSubmit}>
                {submitText}
              </button>
            )}
            {closeText && (
              <button className="btn cancel" onClick={onClose}>
                {closeText}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageModal;