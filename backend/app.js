import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import globalErrorHandler from './controllers/errorController.js';

import blogRouter from './routes/blogRoutes.js';
import courseRouter from './routes/courseRoutes.js';
import enrollemntRouter from './routes/enrollemntRoutes.js';
import feedbackRouter from './routes/feedbackRoutes.js';
import userRouter from './routes/userRoutes.js';
import authRouter from './routes/authRoutes.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL, // e.g. http://localhost:5173 (never '*')
    credentials: true, // required so cookies are allowed
  }),
);

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: 'Too many requests from this IP, please try again in an hour.',
});

app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.use(morgan('dev'));

app.use('/api/v1/users', userRouter);
app.use('/api/v1/blog', blogRouter);
app.use('/api/v1/courses', courseRouter);
app.use('/api/v1/feedbacks', feedbackRouter);
app.use('/api/v1/enrollemnts', enrollemntRouter);
app.use('/api/v1/auth', authRouter);

app.all('/{*splat}', (req, res) => {
  res.status(404).json({
    status: 'failed',
    message: `Could't find URL : ${req.originalUrl}`,
  });
});

app.use(globalErrorHandler);

export default app;
