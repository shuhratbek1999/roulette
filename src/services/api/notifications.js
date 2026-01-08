import api from "./index";

/**
 * Получение списка уведомлений
 * @param {number} page_size - Размер страницы (1-50)
 * @param {number} prev_id - ID предыдущего элемента для пагинации
 * @returns {Promise} - Список уведомлений
 */
export const getNotifications = async (page_size = 50, prev_id = 0) => {
  try {
    const response = await api.get("/users/notifications/list", {
      params: {
        page_size,
        prev_id,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
    throw error;
  }
};

export default {
  getNotifications,
};
