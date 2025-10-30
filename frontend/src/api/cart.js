import api from './auth';
import { tokenStorage } from './token';

const getAuthHeaders = () => {
  const token = tokenStorage.getToken();
  return {
    Authorization: token
  };
};

export const cartAPI = {
  addToCart: async (productId, qty) => {
    const response = await api.post('/api/cart',
      { productId, qty },
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  removeFromCart: async (productId) => {
    const response = await api.delete(`/api/cart/${productId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  getCart: async () => {
    const response = await api.get('/api/cart',
      { headers: getAuthHeaders() }
    );
    return response.data;
  },

  checkout: async () => {
    const response = await api.post('/api/cart/checkout',
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  },
};