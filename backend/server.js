import mongoose from 'mongoose';
import dotenv from 'dotenv';

import app from './app.js';

dotenv.config({ path: './config.env' });

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log('DB connected sucessfully'))
  .catch((err) => console.log('DB connecting error :', err));

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`the server is running on port ${port}`);
});
