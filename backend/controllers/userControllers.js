import asyncHandler from 'express-async-handler';
import multer from 'multer';
import sharp from 'sharp';
import { deleteOne, getAll, getOne, updateOne } from './factoryHndler.js';
import User from '../models/userModel.js';
import AppError from '../utils/appError.js';

export const deleteParamMidd = (req, res, next) => {
  req.body = {
    active: false,
  };
  next();
};

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype === 'image') cb(null, true);
  else cb(new AppError('upload only file of type image.', 400), false);
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

export const uploadUserPhoto = upload.single('profilePic');

export const resizeUserPhoto = asyncHandler(async (req, res, next) => {
  if (!req.file) return next();
  req.file.filename = `user-${req.user._id}-${Date.now()}.jpeg`;
  await sharp(req.file.buffer)
    .resize(500 * 500)
    .toFormat('jpeg')
    .jpeg({ quality: 90 })
    .toFile(`./data/photos/users/${req.file.filename}`);
  next();
});

const alowedFields = (obj, ...fields) => {
  const newObj = {};
  Object.keys.obj.forEach((el) => {
    if (fields.includes(el)) newObj[el] = obj[el];
  });
  return newObj;
};

export const updateMe = asyncHandler(async (req, res, next) => {
  const filteredObj = alowedFields(req.body, 'fullName', 'bio', 'email');
  if (req.file) filteredObj.profilePic = req.file.filename;

  const updatedUser = await User.findByIdAndUpdate(req.params.id, filteredObj, {
    new: true,
    runValidators: true,
  });

  res.status(203).json({
    status: 'Success',
    data: {
      updatedUser,
    },
  });
});

export const getMe = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.user._id);

  res.status(200).json({
    status: 'Success',
    data: {
      user,
    },
  });
});

export const UpdateMyPassword = asyncHandler(async (req, res, next) => {
  const { password, newPassword, newPasswordConfirm } = req.body;

  if (!password || !newPassword || !newPasswordConfirm) {
    return next(new AppError('please provide ur passwords', 400));
  }

  const currentUser = await User.findById(req.user._id).select('+password');

  if (!(await currentUser.correctPassword(password, currentUser.password))) {
    return next(
      new AppError('wrong password, please provide ur correct password.', 400),
    );
  }

  currentUser.password = newPassword;
  currentUser.passwordConform = newPasswordConfirm;

  await currentUser.save();

  res.status(201).json({
    status: 'Success',
    data: {
      currentUser,
    },
  });
});

export const getAllUsers = getAll(User);
export const getUser = getOne(User);
export const updateUser = updateOne(User);
export const deleteUser = deleteOne(User);
