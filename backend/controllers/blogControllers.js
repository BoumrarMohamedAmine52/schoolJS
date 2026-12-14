import { addOne, deleteOne, getAll, getOne, updateOne } from './factoryHndler';
import Blog from '../models/blogModel';

export const getAllBlogs = getAll(Blog);
export const getBlog = getOne(Blog);
export const createBlog = addOne(Blog);
export const updateBlog = updateOne(Blog);
export const deleteBlog = deleteOne(Blog);
