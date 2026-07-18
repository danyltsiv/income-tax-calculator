import express from 'express';
import xmlRoutes from './routes/income-tax-calculator.routes.js';
import setupSwagger from './swagger.js';

const app = express();

app.use(express.json());

app.use('/api', xmlRoutes);

setupSwagger(app);

export default app;
