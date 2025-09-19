import axios from "axios";

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// (Opsional) interceptor: header/logging/handle error global
client.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("[API ERROR]", err?.response || err?.message);
    return Promise.reject(err);
  }
);
