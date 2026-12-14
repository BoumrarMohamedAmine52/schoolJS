import express from 'express';
import {
  forgetPassword,
  logIn,
  logOut,
  resetPassword,
  signUp,
} from '../middlewares/authMiddleware';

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
