import Enrollemnt from '../models/enrollemntModel';
import { addOne, deleteOne, getAll, getOne, updateOne } from './factoryHndler';

export const getAllEnrollemnts = getAll(Enrollemnt);
export const getEnrollemnt = getOne(Enrollemnt);
export const createEnrollemnt = addOne(Enrollemnt);
export const updateEnrollemnt = updateOne(Enrollemnt);
export const deleteEnrollemnt = deleteOne(Enrollemnt);
