import { api } from "../lib/api";

export const getAllCourses = async () => {
  try {
    const { data } = await api.get("/courses");
    return data.data.docs;
  } catch (error) {
    console.log(error.response.message);
  }
};

export const getUser = async (id) => {
  try {
    const { data } = await api.get(`/courses/${id}`);
    return data.data.doc;
  } catch (error) {
    console.log(error.response.message);
  }
};
