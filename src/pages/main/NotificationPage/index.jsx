import React, { useMemo, useEffect } from "react";
import "./index.style.scss";
import { useNotificationStore } from "@/data/notificationStore";

const NotificationPage = () => {
  const { notifications, loading, error, fetchNotifications } = useNotificationStore();

  // Fetch notifications on mount
  useEffect(() => {
    fetchNotifications(50, true);
  }, [fetchNotifications]);

  const dayOrder = (day) => {
    if (day === "Сегодня") return 0;
    if (day === "Вчера") return 1;
    return 2;
  };

  const sortedNotifications = useMemo(() => {
    return [...notifications].sort((a, b) => {
      const orderDiff = dayOrder(a.day) - dayOrder(b.day);
      if (orderDiff !== 0) return orderDiff;

      if (!["Сегодня", "Вчера"].includes(a.day)) {
        return new Date(b.day) - new Date(a.day);
      }

      return 0;
    });
  }, [notifications]);

  let lastDay = null;

  return (
    <section className="notification">
      <div className="notification_content">
        <div className="notification_body">
          {loading && <div className="loading">Загрузка...</div>}

          {error && <div className="error">Ошибка: {error}</div>}

          {!loading && !error && sortedNotifications.length === 0 && (
            <div className="empty">Нет уведомлений</div>
          )}

          {!loading && !error && sortedNotifications.map((item) => {
            const showDay = item.day !== lastDay;
            lastDay = item.day;

            return (
              <div key={item.id} className="item_wrap">
                {showDay && <b className="day_title">{item.day}</b>}

                <div className={`item ${!item.isRead ? "new" : ""}`}>
                  <p>{item.text}</p>
                  <span>{item.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NotificationPage;

