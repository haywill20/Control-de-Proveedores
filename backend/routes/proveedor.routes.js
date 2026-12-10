import { Router } from 'express';
import {
    cambiarEstado,
    consultarProveedor,
    editarProveedor,
    eliminarProveedor,
    obtenerProveedores,
    registrarProveedor,
} from '../controllers/proveedor.controller.js';
import { autenticar } from '../middlewares/auth.middleware.js';
import { permitirRoles } from '../middlewares/permisos.middleware.js';
import {
    validarConsultaProveedores,
    validarEstadoProveedor,
    validarIdProveedor,
    validarProveedor,
} from '../middlewares/validation.middleware.js';
import { ROLES } from '../models/usuario.model.js';

export const proveedorRoutes = Router();

const soloAdmin = permitirRoles(ROLES.ADMIN);

proveedorRoutes.use(autenticar, permitirRoles(ROLES.ADMIN, ROLES.OPERADOR));

proveedorRoutes.get('/', validarConsultaProveedores, obtenerProveedores);
proveedorRoutes.post('/', validarProveedor, registrarProveedor);
proveedorRoutes.get('/:id', validarIdProveedor, consultarProveedor);
proveedorRoutes.put('/:id', validarIdProveedor, validarProveedor, editarProveedor);
proveedorRoutes.patch('/:id/estado', soloAdmin, validarIdProveedor, validarEstadoProveedor, cambiarEstado);
proveedorRoutes.delete('/:id', soloAdmin, validarIdProveedor, eliminarProveedor);
