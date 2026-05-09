import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all products.
 * @returns {Promise<Array>}
 */
export const fetchAllProducts = async () => {
  const response = await apiClient.get('/products');
  return response.data;
};

/**
 * Fetch a single product by ID.
 * @param {number} id
 * @returns {Promise<Object>}
 */
export const fetchProductById = async (id) => {
  const response = await apiClient.get(`/products/${id}`);
  return response.data;
};

/**
 * Fetch all category names.
 * @returns {Promise<Array<string>>}
 */
export const fetchCategories = async () => {
  const response = await apiClient.get('/products/categories');
  return response.data;
};

/**
 * Fetch products filtered by category.
 * @param {string} category
 * @returns {Promise<Array>}
 */
export const fetchProductsByCategory = async (category) => {
  const response = await apiClient.get(`/products/category/${category}`);
  return response.data;
};

export default apiClient;
