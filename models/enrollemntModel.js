import mongoose from 'mongoose';

const enrollemntSchema = mongoose.Schema({
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: [true, 'a enrollemnt must be for a course.'],
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'a enrollemnt must be a student.'],
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'completed'],
    default: 'pending',
  },
});

const Enrollemnt = mongoose.model('Enrollemnt', enrollemntSchema);

export default Enrollemnt;
