import mongoose from 'mongoose';

const courseSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'a course must have a title'],
    },
    instructor: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'a course must teached by an instructor.'],
    },
    domain: {
      type: String,
      required: [true, 'a course must belong to domain'],
    },
    level: {
      type: String,
      required: [true, 'a course must have a level'],
    },
    price: {
      type: Number,
      required: [true, 'a course must have price'],
    },
    startDate: {
      type: Date,
      required: [true, 'a course must have a starting date.'],
    },
    duration: {
      type: Number,
    },
    description: {
      type: String,
    },
    content: {
      type: [String],
    },
    thumbnail: {
      type: String,
    },
    avgRating: {
      type: Number,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }, // Ensures virtuals show up when converted to JSON
    toObject: { virtuals: true },
  },
);

courseSchema.virtual('feedbacks', {
  ref: 'Course',
  foreignField: '_id',
  localField: 'course',
});

courseSchema.pre('/^findById/', function () {
  this.populate({
    path: 'feedbacks',
    select: '-__v -updatedAt',
  });
});

// courseModel.js
courseSchema.pre(/^find/, function () {
  this.populate({ path: 'instructor' });
});

const Course = mongoose.model('Course', courseSchema);

export default Course;
