import express from 'express';
import { vehicleRoutes, driverRoutes, usageRoutes } from './routes';
import { notFoundHandler, errorHandler } from './middlewares';

const app = express();

app.use(express.json());

app.use('/vehicles', vehicleRoutes);
app.use('/drivers', driverRoutes);
app.use('/usages', usageRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
