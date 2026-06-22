import api from "./api";

export const apiService = {
  get: async (url: string, params?: any) => {
    const response = await api.get(url, { params });
    return response.data;
  },

  post: async (url: string, data?: any) => {
    const response = await api.post(url, data);
    return response.data;
  },

  put: async (url: string, data?: any) => {
    const response = await api.put(url, data);
    return response.data;
  },

  delete: async (url: string) => {
    const response = await api.delete(url);
    return response.data;
  },
};