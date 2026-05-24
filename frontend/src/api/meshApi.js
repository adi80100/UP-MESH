import axios from "./axios";

export const sendPayment = (data) => axios.post("/send", data);
export const gossip = () => axios.post("/gossip");
export const flush = () => axios.post("/flush");
export const resetMesh = () => axios.post("/reset");

export const getMesh = () => axios.get("/mesh");
export const getAccounts = () => axios.get("/accounts");