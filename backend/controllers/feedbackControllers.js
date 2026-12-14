import Feedback from '../models/feedbackModel';
import { addOne, deleteOne, getAll, getOne, updateOne } from './factoryHndler';

export const getAllFeedbacks = getAll(Feedback);
export const getFeedback = getOne(Feedback);
export const createFeedback = addOne(Feedback);
export const updateFeedback = updateOne(Feedback);
export const deleteFeedback = deleteOne(Feedback);
