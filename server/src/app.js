import express from 'express';
import applications from './routes/applications.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use('/api/applications', applications);
app.use('/api', (req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

export default app;
