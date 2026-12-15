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
} from '../controllers/userControllers.js';
import { authorizeTo, protect } from '../middlewares/authMiddleware.js';

const Router = express.Router();

Router.get('/', protect, authorizeTo('admin'), getAllUsers);

Router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser);

export default Router;
