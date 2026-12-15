import { api } from "../lib/api";

export const getAllCourses = async () => {
  const { data } = await api.get("/courses");
  return data.data.docs;
};

export const getUser = async (id) => {
  const { data } = await api.get(`/courses/${id}`);
  return data.data.doc;
};
