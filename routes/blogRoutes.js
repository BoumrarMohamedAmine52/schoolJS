import express from 'express';
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlog,
  updateBlog,
} from '../controllers/blogControllers';
import { authorizeTo, protect } from '../middlewares/authMiddleware';

const Router = express.Router();

Router.route('/')
  .get(getAllBlogs)
  .post(protect, authorizeTo('admin'), createBlog);

Router.route('/:id')
  .get(getBlog)
  .patch(protect, authorizeTo('admin'), updateBlog)
  .delete(protect, authorizeTo('admin'), deleteBlog);

export default Router;
