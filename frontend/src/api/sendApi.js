import axios from "./axios";

export const sendPayment = (data) => {
  return axios.post("/send",data);
};