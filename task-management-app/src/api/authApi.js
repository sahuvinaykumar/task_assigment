import api from "./axios";

export const signupUser = (data) => {
  return api.post("/user/signup", data);
};
