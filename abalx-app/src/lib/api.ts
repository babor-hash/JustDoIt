import axios from 'axios';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.abalx.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

apiClient.interceptors.request.use(async (config) => {
  // Attach auth token if available (wired later)
  return config;
});

export type PagedResponse<T> = {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
};

