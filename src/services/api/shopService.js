import api from "./index";

/**
 * Получение списка магазинов
 * @param {number} page_size
 * @param {number} prev_id
 * @param {number} city_id
 * @returns {Promise}
 */
export const getShopsList = async (
  page_size = 50,
  prev_id = 0,
  city_id = 1
) => {
  try {
    const response = await api.get("/shops/list", {
      params: {
        page_size,
        prev_id,
        city_id: Number(city_id),
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Получение магазина по ID
 * @param {number} shop_id - ID магазина
 * @returns {Promise} - Данные магазина
 */
export const getShopById = async (shop_id) => {
  try {
    const response = await api.get("/shops/get", {
      params: {
        shop_id: Number(shop_id),
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default {
  getShopsList,
  getShopById,
};
