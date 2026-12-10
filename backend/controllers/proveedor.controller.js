import { crearProveedor, listarProveedores } from '../services/proveedor.service.js';

export async function registrarProveedor(req, res) {
    const data = await crearProveedor(req.body);

    res.status(201).json({ success: true, message: 'Proveedor registrado correctamente', data });
}

export async function obtenerProveedores(req, res) {
    const data = await listarProveedores(req.consulta);

    res.status(200).json({ success: true, message: 'Proveedores obtenidos correctamente', data });
}
