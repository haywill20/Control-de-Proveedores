import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { Usuario } from '../models/usuario.model.js';
import { AppError } from '../utils/appError.js';

export async function autenticar(req, res, next) {
    const [scheme, token] = (req.headers.authorization ?? '').split(' ');

    if (scheme !== 'Bearer' || !token) {
        throw new AppError(401, 'Debe iniciar sesión');
    }

    let payload;

    try {
        payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
    } catch {
        throw new AppError(401, 'Sesión inválida o expirada');
    }

    // Se consulta la base para que desactivar un usuario tenga efecto inmediato.
    const usuario = await Usuario.findByPk(payload.sub);

    if (!usuario || usuario.estado !== 'activo') {
        throw new AppError(401, 'Sesión inválida o expirada');
    }

    req.usuario = { id: usuario.id, rol: usuario.rol };
    next();
}
