import { crearProveedor } from '../services/proveedor.service.js';

export async function registrarProveedor(req, res) {
    const data = await crearProveedor(req.body);

    res.status(201).json({ success: true, message: 'Proveedor registrado correctamente', data });
}
