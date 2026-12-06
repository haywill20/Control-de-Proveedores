import { iniciarSesion } from '../services/auth.service.js';

export async function login(req, res) {
    const data = await iniciarSesion(req.body);

    res.status(200).json({ success: true, message: 'Sesión iniciada correctamente', data });
}
