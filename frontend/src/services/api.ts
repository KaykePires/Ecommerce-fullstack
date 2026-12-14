import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});


client.interceptors.request.use(
    (config) => {

    const token = localStorage.getItem("token")


    if (token) {
      config.headers.Authorization = `Bearer ${token}` ;
    }
    return config;
  },
  function rejectInvalidRequest(error) {
    return Promise.reject(error);
  },
  { synchronous: true }
);

export default client;