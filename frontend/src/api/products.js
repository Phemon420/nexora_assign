import axios from 'axios';

export const productsAPI = {
  getAll: async () => {
    const response = await axios.get('https://fakestoreapi.com/products');
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  },
};