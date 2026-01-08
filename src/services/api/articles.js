import api from "./index";

/**
 * Получение списка новостей
 * @param {number} page_size - Размер страницы (1-50)
 * @param {number} prev_id - ID предыдущего элемента для пагинации
 * @returns {Promise} - Список новостей
 */
export const getArticlesList = async (page_size = 50, prev_id = 0) => {
  try {
    const response = await api.get("/articles/list", {
      params: {
        page_size,
        prev_id,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching articles list:", error);
    throw error;
  }
};

/**
 * Получение новости по ID
 * @param {number} article_id - ID новости
 * @returns {Promise} - Данные новости
 */
export const getArticleById = async (article_id) => {
  try {
    const response = await api.get("/articles/get", {
      params: {
        article_id,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching article:", error);
    throw error;
  }
};

export default {
  getArticlesList,
  getArticleById,
};
