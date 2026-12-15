import { api } from "../lib/api";

export const getAllFeedbacks = async () => {
  try {
    const { data } = await api.get("/feedbacks");
    return data.data.docs;
  } catch (error) {
    console.log(error.response.message);
  }
};
