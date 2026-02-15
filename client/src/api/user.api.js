import api from "./axios";

export const getProfileApi = () => api.get("/user/profile");

