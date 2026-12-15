import Enrollemnt from '../models/enrollemntModel.js';
import {
  addOne,
  deleteOne,
  getAll,
  getOne,
  updateOne,
} from './factoryHndler.js';

export const getAllEnrollemnts = getAll(Enrollemnt);
export const getEnrollemnt = getOne(Enrollemnt);
export const createEnrollemnt = addOne(Enrollemnt);
export const updateEnrollemnt = updateOne(Enrollemnt);
export const deleteEnrollemnt = deleteOne(Enrollemnt);
