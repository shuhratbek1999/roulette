import React, { useState, useEffect } from "react";
import "./index.style.scss";
import readIcon from "@/assets/read-icon.svg";
import PageModal from "../PageModal";
import { useNotificationStore } from "@/data/notificationStore";

const NotificationModal = ({ isOpen, onClose }) => {
  const { notifications, loading, error, fetchNotifications, markAllRead } = useNotificationStore();
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Fetch notifications when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchNotifications(50, true);
    }
  }, [isOpen, fetchNotifications]);

  if (!isOpen) return null;

  const handleMarkAllRead = () => {
    markAllRead();
    setConfirmOpen(false);
    onClose();
  };

  return (
    <>
      <section className="notification_modal" onClick={onClose}>
        <div
          className="notification_content"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="notification_header">
            <h4>Уведомления</h4>
            <button className="read_btn" onClick={() => setConfirmOpen(true)}>
              <img src={readIcon} alt="read" />
            </button>
          </div>

          <div className="notification_body">
            {loading && <div className="loading">Загрузка...</div>}

            {error && <div className="error">Ошибка: {error}</div>}

            {!loading && !error && notifications.length === 0 && (
              <div className="empty">Нет уведомлений</div>
            )}

            {!loading && !error && notifications.map(item => (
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
      </section>

      <PageModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onSubmit={handleMarkAllRead}
        title="Отметить все уведомления прочитанными?"
        submitText="Да"
        closeText="Отмена"
      />
    </>
  );
};


export default NotificationModal;