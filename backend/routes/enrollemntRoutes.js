import express from 'express';
import {
  createEnrollemnt,
  deleteEnrollemnt,
  getAllEnrollemnts,
  getEnrollemnt,
  updateEnrollemnt,
} from '../controllers/enrollemntControllers.js';
import { authorizeTo, protect } from '../middlewares/authMiddleware.js';

const Router = express.Router();

Router.use(protect);

Router.route('/')
  .get(authorizeTo('admin'), getAllEnrollemnts)
  .post(authorizeTo('student'), createEnrollemnt);

Router.route('/:id')
  .get(authorizeTo('admin', 'student'), getEnrollemnt)
  .patch(authorizeTo('admin'), updateEnrollemnt)
  .delete(authorizeTo('admin'), deleteEnrollemnt);

export default Router;
