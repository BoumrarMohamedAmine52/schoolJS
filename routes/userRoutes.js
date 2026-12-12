import express from 'express';
import {
  deleteUser,
  getAllUsers,
  getMe,
  getUser,
  resizeUserPhoto,
  updateMe,
  UpdateMyPassword,
  updateUser,
  uploadUserPhoto,
} from '../controllers/userControllers';
import { authorizeTo, protect } from '../middlewares/authMiddleware';

const Router = express.Router();

Router.get('/', protect, authorizeTo('admin'), getAllUsers);

Router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser);

Router.route('/me')
  .get(protect, getMe)
  .patch(protect, uploadUserPhoto, resizeUserPhoto, updateMe);

Router.route('/password').patch(protect, UpdateMyPassword);

export default Router;
