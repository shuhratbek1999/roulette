import { create } from "zustand";
import { getNotifications } from "@/services/api/notifications";

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  loading: false,
  error: null,
  hasMore: true,
  prevId: 0,

  // Fetch notifications from API
  fetchNotifications: async (pageSize = 50, reset = false) => {
    set({ loading: true, error: null });
    
    try {
      const currentPrevId = reset ? 0 : get().prevId;
      const response = await getNotifications(pageSize, currentPrevId);
      
      const newNotifications = response.data || [];
      
      set((state) => ({
        notifications: reset 
          ? newNotifications 
          : [...state.notifications, ...newNotifications],
        loading: false,
        hasMore: newNotifications.length === pageSize,
        prevId: newNotifications.length > 0 
          ? newNotifications[newNotifications.length - 1].id 
          : currentPrevId,
      }));
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || "Ошибка загрузки уведомлений" 
      });
    }
  },

  // Refresh notifications (reset and fetch)
  refreshNotifications: async () => {
    await get().fetchNotifications(50, true);
  },

  setNotifications: (notifications) => set({ notifications }),

  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({
        ...n,
        isRead: true,
      })),
    })),
}));
