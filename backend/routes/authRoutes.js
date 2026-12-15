import express from 'express';
import {
  forgetPassword,
  logIn,
  logOut,
  protect,
  resetPassword,
  signUp,
} from '../middlewares/authMiddleware.js';
import {
  getMe,
  resizeUserPhoto,
  updateMe,
  UpdateMyPassword,
  uploadUserPhoto,
} from '../controllers/userControllers.js';

const Router = express.Router();

Router.post('/signUp', signUp);
Router.post('/logIn', logIn);
Router.post('/logOut', logOut);
Router.post('/forgotPassword', forgetPassword);
Router.patch('/reset/:resetToken', resetPassword);

Router.route('/me')
  .get(protect, getMe)
  .patch(protect, uploadUserPhoto, resizeUserPhoto, updateMe);

Router.route('/password').patch(protect, UpdateMyPassword);

export default Router;
