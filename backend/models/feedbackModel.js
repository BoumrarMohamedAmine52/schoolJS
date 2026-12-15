import mongoose from 'mongoose';

const feedbackSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'a feedback must belong to a student'],
    },
    course: {
      type: mongoose.Schema.ObjectId,
      ref: 'Course',
      required: [true, 'a feedback must be for a course'],
    },
    courseRating: {
      type: Number,
      required: [true, 'a feedback must have a rating for the course'],
    },
    instructorRating: {
      type: Number,
    },
    feedback: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }, // Ensures virtuals show up when converted to JSON
    toObject: { virtuals: true },
  },
);

feedbackSchema.pre(/^find/, function () {
  this.populate({ path: 'user' });
});

const Feedback = mongoose.model('Feedback', feedbackSchema);

export default Feedback;
