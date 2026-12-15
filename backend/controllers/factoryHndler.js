import asyncHandler from 'express-async-handler';
import AppError from '../utils/appError.js';

export const getAll = (Model) =>
  asyncHandler(async (req, res, next) => {
    const docs = await Model.find();

    res.status(200).json({
      status: 'Success',
      data: {
        docs,
      },
    });
  });

export const getOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findbyId(req.params.id);

    if (!doc) return next(new AppError('there is no doc with that id.', 404));

    res.status(200).json({
      status: 'Success',
      data: {
        doc,
      },
    });
  });

export const addOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.create(req.body);

    res.status(201).json({
      status: 'Success',
      data: {
        doc,
      },
    });
  });

export const updateOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!doc) return next(new AppError('there is no doc with that id.', 404));

    res.status(203).json({
      status: 'Success',
      data: {
        doc,
      },
    });
  });

export const deleteOne = (Model) =>
  asyncHandler(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);

    if (!doc) return next(new AppError('there is no doc with that id.', 404));

    res.status(204).json({
      status: 'Success',
    });
  });
