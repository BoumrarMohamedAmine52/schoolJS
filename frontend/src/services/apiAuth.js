import { api } from "../lib/api";

export const getCurrentUser = async () => {
  try {
    const { data } = await api.get("/users/me");
    return data.data.user;
  } catch (error) {
    if (error.response.status === 401) return null;
    throw error;
  }
};

export const logIn = async (body) => {
  try {
    const { data } = await api.post("/auth/logIn", body);
    return data.data.user;
  } catch (error) {
    console.log(error);
  }
};

export const signUp = async (body) => {
  try {
    const { data } = await api.post("/auth/signUp", body);
    return data.data.user;
  } catch (error) {
    console.log(error);
  }
};

export const logOut = async () => {
  await api.get("/auth.logOut");
};
