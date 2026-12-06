import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { manejarErrores, rutaNoEncontrada } from './middlewares/error.middleware.js';
import { limiteGeneral } from './middlewares/security.middleware.js';
import { routes } from './routes/index.routes.js';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigins }));
app.use(limiteGeneral);
app.use(express.json({ limit: '10kb' }));

app.use('/api', routes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);
