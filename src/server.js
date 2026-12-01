import './env.js';
import dns from 'node:dns';
import { errors } from 'celebrate';
import cookieParser from 'cookie-parser';
import userRouter
  from './routes/userRoutes.js';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import express from 'express';
import cors from 'cors';
import authRouter from './routes/authRoutes.js';


import { connectMongoDB } from './db/connectMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

import notesRouter from './routes/notesRoutes.js';


const app = express();

const PORT = process.env.PORT || 3000;


app.use(logger);
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use(notesRouter);
app.use(authRouter);
app.use(userRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

const bootstrap = async () => {
  await connectMongoDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

bootstrap();
