import express from 'express';
import morgan from 'morgan';
import globalErrorHandler from './controllers/errorController';

import blogRouter from './routes/blogRoutes';
import courseRouter from './routes/courseRoutes';
import enrollemntRouter from './routes/enrollemntRoutes';
import feedbackRouter from './routes/feedbackRoutes';
import userRouter from './routes/userRoutes';

const app = express();

app.use(express.json({ limit: '10kb' }));

app.use(morgan('dev'));

app.use('/api/v1/users', userRouter);
app.use('/api/v1/blog', blogRouter);
app.use('/api/v1/courses', courseRouter);
app.use('/api/v1/feedbacks', feedbackRouter);
app.use('/api/v1/enrollemnts', enrollemntRouter);

app.all('*', (req, res) => {
  res.status(404).json({
    status: 'failed',
    message: `Could't find URL : ${req.originalUrl}`,
  });
});

app.use(globalErrorHandler);

export default app;
