import {
    actualizarProveedor,
    cambiarEstadoProveedor,
    crearProveedor,
    listarProveedores,
    obtenerProveedor,
} from '../services/proveedor.service.js';

export async function registrarProveedor(req, res) {
    const data = await crearProveedor(req.body);

    res.status(201).json({ success: true, message: 'Proveedor registrado correctamente', data });
}

export async function obtenerProveedores(req, res) {
    const data = await listarProveedores(req.consulta);

    res.status(200).json({ success: true, message: 'Proveedores obtenidos correctamente', data });
}

export async function consultarProveedor(req, res) {
    const data = await obtenerProveedor(req.params.id);

    res.status(200).json({ success: true, message: 'Proveedor obtenido correctamente', data });
}

export async function editarProveedor(req, res) {
    const data = await actualizarProveedor(req.params.id, req.body);

    res.status(200).json({ success: true, message: 'Proveedor actualizado correctamente', data });
}

export async function cambiarEstado(req, res) {
    const data = await cambiarEstadoProveedor(req.params.id, req.body.estado);

    res.status(200).json({ success: true, message: 'Estado actualizado correctamente', data });
}

// Baja lógica: el proveedor se conserva para no perder su historial de deudas y abonos.
export async function eliminarProveedor(req, res) {
    const data = await cambiarEstadoProveedor(req.params.id, 'inactivo');

    res.status(200).json({ success: true, message: 'Proveedor dado de baja correctamente', data });
}
