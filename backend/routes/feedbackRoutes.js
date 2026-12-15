import express from 'express';
import {
  createFeedback,
  deleteFeedback,
  getAllFeedbacks,
  getFeedback,
  updateFeedback,
} from '../controllers/feedbackControllers.js';
import { authorizeTo, protect } from '../middlewares/authMiddleware.js';

const Router = express.Router();

Router.route('/')
  .get(getAllFeedbacks)
  .post(protect, authorizeTo('student'), createFeedback);

Router.route('/:id')
  .get(getFeedback)
  .patch(protect, authorizeTo('admin', 'student'), updateFeedback)
  .delete(protect, authorizeTo('admin', 'student'), deleteFeedback);

export default Router;
