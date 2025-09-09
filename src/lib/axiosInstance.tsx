import axios, { AxiosInstance } from "axios";

const baseURL = process.env.API_HOST as string;

export const api: AxiosInstance = axios.create({
  baseURL,
  timeout: 10000,
});

[api].forEach((instance) => {
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("access_token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
  );
});