import mongoose from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcrypt';

const userSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      unique: true,
      required: [true, 'a user must have a name.'],
      trim: true,
    },

    email: {
      type: String,
      required: [true, 'a user must have an email'],
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, 'Please provide a valid email.'],
    },
    password: {
      type: String,
      required: [true, 'a user must have a password.'],
      min: 8,
    },
    passwordConfirm: {
      type: String,
      required: [true, 'a user must confirm its password.'],
      validate: {
        validator: function (el) {
          return el === this.password;
        },
        message: 'Passwords are note matched.',
      },
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'instructor', 'admin'],
      default: 'student',
    },
    profilePic: {
      type: String,
    },
    rating: {
      type: Number,
    },
    bio: {
      type: String,
    },
    // courses: [
    //   {
    //     course: {
    //       type: mongoose.Schema.ObjectId,
    //       ref: 'Course',
    //     },
    //     status: {
    //       type: String,
    //       enum: ['pending', 'active', 'completed'],
    //     },
    //   },
    // ],
    passwordChangedAt: {
      type: Date,
    },
    resetToken: {
      type: String,
    },
    resetTokenExat: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true }, // Ensures virtuals show up when converted to JSON
    toObject: { virtuals: true },
  },
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return next();

  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
});

userSchema.pre('save', function () {
  // 1. Check if the password was actually changed
  const passwordWasChanged = this.isModified('password');

  // 2. Check if this is an existing user updating their profile (not a brand new signup)
  const isExistingUser = !this.isNew;

  // 3. Only set the timestamp if BOTH are true
  if (passwordWasChanged && isExistingUser) {
    this.passwordChangedAt = Date.now() - 1000;
  }
});

userSchema.methods.correctPassword = async function (
  inputPassword,
  userPassword,
) {
  return bcrypt.compare(inputPassword, userPassword);
};

userSchema.methods.changedPasswordAfter = function (tokenTimestmpIat) {
  if (this.passwordChangedAt) {
    const t = parseInt(this.passwordChangedAt.getTime() / 1000, 10);

    return t > tokenTimestmpIat;
  }
  return false;
};

userSchema.methods.createResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString('hex');

  this.resetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');

  this.resetTokenExat = Date.now() + 10 * 60 * 1000 - 1;

  return resetToken;
};

// userSchema.pre('/^find/', function(next){
//   this.find({active : {$ne : false}})
//   next();
// })

const User = mongoose.model('User', userSchema);

export default User;
