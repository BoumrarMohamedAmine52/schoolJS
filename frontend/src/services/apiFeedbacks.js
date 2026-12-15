import { api } from "../lib/api";

export const getAllFeedbacks = async () => {
  const { data } = await api.get("/feedbacks");
  return data.data.docs;
};
