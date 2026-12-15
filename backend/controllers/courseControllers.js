import {
  addOne,
  deleteOne,
  getAll,
  getOne,
  updateOne,
} from './factoryHndler.js';
import Course from '../models/courseModel.js';

export const getAllCourses = getAll(Course);
export const getCourse = getOne(Course);
export const createCourse = addOne(Course);
export const updateCourse = updateOne(Course);
export const deleteCourse = deleteOne(Course);
