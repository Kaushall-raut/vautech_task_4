import axios from "axios";

const API_URL = import.meta.env.Frontend_API_URL;

export const predictUser = (data) => {
  return axios.post(`${API_URL}/predict`, data);
};