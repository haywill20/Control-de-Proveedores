import { Router } from 'express';
import { authRoutes } from './auth.routes.js';
import { proveedorRoutes } from './proveedor.routes.js';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/proveedores', proveedorRoutes);
