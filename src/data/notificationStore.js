import { create } from "zustand";

export const useNotificationStore = create((set) => ({
  notifications: [
    {
      id: 1,
      isRead: false,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      day: "Сегодня",
    },
    {
      id: 2,
      isRead: false,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      day: "Вчера",
    },
    {
      id: 3,
      isRead: true,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      day: "22.10.2025",
    },
    {
      id: 4,
      isRead: true,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      day: "22.10.2025",
    },
    {
      id: 5,
      isRead: true,
      text: "Поздравляем! Вы заняли 4-е место в лоттереи от магазина “Юность. Напишите магазину чтобы получить свой приз.",
      time: "16:40",
      day: "21.10.2025",
    },
  ],

  setNotifications: (notifications) => set({ notifications }),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({
        ...n,
        isRead: true,
      })),
    })),
}));
