// Usage (run from the backend folder):
//   node seed/seed.js --import     delete old data, then insert the fake data
//   node seed/seed.js --delete     delete all documents from the 5 collections
//
// WARNING: both commands EMPTY the collections first. Use a development database only.

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import User from '../models/userModel.js';
import Course from '../models/courseModel.js';
import Enrollemnt from '../models/enrollemntModel.js';
import Feedback from '../models/feedbackModel.js';
import Blog from '../models/blogModel.js';

dotenv.config({ path: './config.env' });

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
const read = (name) => JSON.parse(fs.readFileSync(path.join(dir, `${name}.json`), 'utf-8'));

const deleteAll = async () => {
  await Promise.all([
    User.deleteMany(),
    Course.deleteMany(),
    Enrollemnt.deleteMany(),
    Feedback.deleteMany(),
    Blog.deleteMany(),
  ]);
  console.log('All data deleted.');
};

const importAll = async () => {
  await deleteAll();

  // Users go through create() so the "pre save" hook hashes "pass1234".
  // (insertMany would skip that hook and store the password as plain text.)
  const users = read('users').map((u) => ({ ...u, passwordConfirm: u.password }));
  await User.create(users);

  await Course.insertMany(read('courses'));
  await Enrollemnt.insertMany(read('enrollments'));
  await Feedback.insertMany(read('feedbacks'));
  await Blog.insertMany(read('blogs'));

  console.log(
    `Imported: ${await User.countDocuments()} users, ${await Course.countDocuments()} courses, ` +
      `${await Enrollemnt.countDocuments()} enrollments, ${await Feedback.countDocuments()} feedbacks, ` +
      `${await Blog.countDocuments()} blog posts.`,
  );
};

const run = async () => {
  const flag = process.argv[2];

  if (process.env.NODE_ENV === 'production') {
    console.log('Refusing to run in production.');
    process.exit(1);
  }
  if (flag !== '--import' && flag !== '--delete') {
    console.log('Use:  node seed/seed.js --import   or   node seed/seed.js --delete');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.DB_URL);
    console.log(`Connected to database "${mongoose.connection.name}".`);
    if (flag === '--import') await importAll();
    else await deleteAll();
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
