import { api } from "../lib/api";

export const getAllBlogs = async () => {
  try {
    const { data } = await api.get("/blogs");
    return data.data.docs;
  } catch (error) {
    console.log(error.response.message);
  }
};

export const getBlog = async (id) => {
  try {
    const { data } = await api.get(`/blogs/${id}`);
    return data.data.doc;
  } catch (error) {
    console.log(error.response.message);
  }
};
