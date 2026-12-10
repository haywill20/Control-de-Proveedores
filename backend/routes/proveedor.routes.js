import { Router } from 'express';
import { obtenerProveedores, registrarProveedor } from '../controllers/proveedor.controller.js';
import { autenticar } from '../middlewares/auth.middleware.js';
import { permitirRoles } from '../middlewares/permisos.middleware.js';
import { validarConsultaProveedores, validarProveedor } from '../middlewares/validation.middleware.js';
import { ROLES } from '../models/usuario.model.js';

export const proveedorRoutes = Router();

proveedorRoutes.use(autenticar, permitirRoles(ROLES.ADMIN, ROLES.OPERADOR));

proveedorRoutes.get('/', validarConsultaProveedores, obtenerProveedores);
proveedorRoutes.post('/', validarProveedor, registrarProveedor);
