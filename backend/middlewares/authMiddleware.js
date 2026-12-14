import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import { jwtVerify } from 'jose';

import AppError from '../utils/appError.js';
import User from '../models/userModel.js';
import Email from '../utils/email.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPRING_IN,
  });

export const signUp = asyncHandler(async (req, res, next) => {
  const newUser = await User.create({
    fullName: req.body.fullName,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
  });

  const token = signToken(newUser._id);

  res.status(201).json({
    status: 'Success',
    token,
    data: {
      newUser,
    },
  });
});

export const logIn = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password.', 400));
  }

  const user = await User.findOne({ email }).select('+password');

  if (
    !user ||
    !(await user.correctPassword(req.body.password, user.password))
  ) {
    return next(new AppError('Wrong email or password.', 401));
  }

  const token = signToken(user._id);

  res.status(200).json({
    status: 'Success',
    token,
    data: {
      user,
    },
  });
});

export const protect = asyncHandler(async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(
      new AppError('ur are not loged in, please login  to get access.', 401),
    );
  }

  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token, secret);

  const currentUser = await User.findById(payload.id);

  if (!currentUser) {
    return next(
      new AppError('the user assiged to this token , no longer exist.', 401),
    );
  }

  if (currentUser.changedPasswordAfter(payload.iat)) {
    return next(
      new AppError('User recently changed password. Please log in again.', 401),
    );
  }

  req.user = currentUser;
  next();
});

export const authorizeTo =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError('U are not authorized to perform this action', 403),
      );
    }

    next();
  };

export const forgetPassword = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return next(new AppError('there is no user with that email adresse.', 404));
  }

  try {
    const resetToken = user.createResetToken();
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${req.protocol}//:${req.get('host')}/api/v1/auth/resetPassword/${resetToken}`;

    await new Email(user, resetUrl).sendResetPasswordEmail();
    res.status(200).json({
      status: 'Success',
      message: 'Message sent to email.',
    });
  } catch (error) {
    user.resetToken = undefined;
    user.resetTokenExat = undefined;

    await user.save({ validateBeforeSave: false });

    return next(new AppError('there was a problem sending the email.', 500));
  }
});

export const resetPassword = asyncHandler(async (req, res, next) => {
  const { newPassword, newPasswordConfirm } = req.body;

  if (!newPassword || newPasswordConfirm) {
    return next(new AppError('please enter ur new password'));
  }

  const hashedResetToken = crypto
    .createHash('sha256')
    .update(req.params.resetToken)
    .digest('hex');

  const user = await User.findOne({
    resetToken: hashedResetToken,
    resetTokenExat: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError('the token is invalid or expired.', 400));
  }

  user.password = newPassword;
  user.passwordConfirm = newPasswordConfirm;
  user.resetToken = undefined;
  user.resetTokenExat = undefined;

  await user.save();

  const token = signToken(user._id);

  res.status(201).json({
    status: 'Success',
    message: 'the password has been reset sccesfully',
    token,
    data: {
      user,
    },
  });
});
