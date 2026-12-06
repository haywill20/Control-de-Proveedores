import { Router } from 'express';
import { registrarProveedor } from '../controllers/proveedor.controller.js';
import { autenticar } from '../middlewares/auth.middleware.js';
import { permitirRoles } from '../middlewares/permisos.middleware.js';
import { validarProveedor } from '../middlewares/validation.middleware.js';
import { ROLES } from '../models/usuario.model.js';

export const proveedorRoutes = Router();

proveedorRoutes.post(
    '/',
    autenticar,
    permitirRoles(ROLES.ADMIN, ROLES.OPERADOR),
    validarProveedor,
    registrarProveedor,
);
