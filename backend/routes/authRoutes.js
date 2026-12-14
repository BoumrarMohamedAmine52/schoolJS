import express from 'express';
import {
  forgetPassword,
  logIn,
  resetPassword,
  signUp,
} from '../middlewares/authMiddleware';

const Router = express.Router();

Router.post('/signUp', signUp);
Router.post('/logIn', logIn);

Router.get('/forgetPassword', forgetPassword);
Router.patch('/reset/:resetToken', resetPassword);
