import React, { useState, useEffect } from "react";
import "./index.style.scss";
import readIcon from "@/assets/read-icon.svg";
import PageModal from "../PageModal";

const NotificationModal = ({ isOpen, onClose, onUnreadChange }) => {

  // ❗ Hooks doim tepada
  const [open, setOpen] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      isRead: false,
    },
    {
      id: 2,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      isRead: false,
    },
    {
      id: 3,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазinu чтобы получить свой priz.",
      time: "16:40",
      isRead: false,
    },
    {
      id: 4,
      text: "Поздравляем! Вы заняли 4-е место...",
      time: "16:40",
      isRead: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    onUnreadChange?.(unreadCount);
  }, [unreadCount, onUnreadChange]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    setNotifications(prev =>
      prev.map(item => ({ ...item, isRead: true }))
    );
    setOpen(false);
    onClose();
  };

  return (
    <>
      <section className="notification_modal" onClick={onClose}>
        <div className="container">
          <div
            className="notification_content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="notification_header">
              <h4>Уведомления</h4>
              <button className="read_btn" onClick={() => setOpen(true)}>
                <img src={readIcon} alt="read icon" />
              </button>
            </div>

            <div className="notification_body">
              {notifications.map(item => (
                <div
                  key={item.id}
                  className={`item ${!item.isRead ? "new" : ""}`}
                >
                  <p>{item.text}</p>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        title="Отметить все уведомления прочитанными?"
        submitText="Да, отметить"
        closeText="Отмена"
      />
    </>
  );
};

export default NotificationModal;
