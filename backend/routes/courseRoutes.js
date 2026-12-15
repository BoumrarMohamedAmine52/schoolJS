import express from 'express';
import {
  createCourse,
  deleteCourse,
  getAllCourses,
  getCourse,
  updateCourse,
} from '../controllers/courseControllers.js';
import { authorizeTo, protect } from '../middlewares/authMiddleware.js';

const Router = express.Router();

Router.route('/')
  .get(getAllCourses)
  .post(protect, authorizeTo('admin'), createCourse);
Router.route('/:id')
  .get(getCourse)
  .patch(protect, authorizeTo('admin'), updateCourse)
  .delete(protect, authorizeTo('admin'), deleteCourse);

export default Router;
