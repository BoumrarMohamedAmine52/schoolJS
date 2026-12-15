import { api } from "../lib/api";

export const getAllBlogs = async () => {
  const { data } = await api.get("/blogs");
  return data.data.docs;
};

export const getBlog = async (id) => {
  const { data } = await api.get(`/blogs/${id}`);
  return data.data.doc;
};
