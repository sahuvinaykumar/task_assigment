import api from "./axios";

export const getAllUsers = () =>
  api.get("/user/getallusers");
