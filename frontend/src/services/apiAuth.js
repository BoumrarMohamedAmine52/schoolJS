import { api } from "../lib/api";

export const getCurrentUser = async () => {
  try {
    const { data } = await api.get("/users/me");
    return data.data.user;
  } catch (error) {
    if (error.response?.status === 401) return null; // not logged in is normal, not an error
    throw error; // real problems stay errors
  }
};

export const logIn = async (body) => {
  const { data } = await api.post("/auth/logIn", body);
  return data.data.user;
};

export const signUp = async (body) => {
  const { data } = await api.post("/auth/signUp", body);
  return data.data.user;
};

export const logOut = async () => {
  await api.post("/auth/logOut");
};
