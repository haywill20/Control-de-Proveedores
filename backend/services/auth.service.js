import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { Usuario } from '../models/usuario.model.js';
import { AppError } from '../utils/appError.js';

export const SALT_ROUNDS = 12;

// Permite que un usuario inexistente tarde lo mismo que una contraseña incorrecta.
const DUMMY_HASH = bcrypt.hashSync('usuario-inexistente', SALT_ROUNDS);

export async function iniciarSesion({ usuario, password }) {
    const cuenta = await Usuario.findOne({ where: { usuario } });
    const passwordValida = await bcrypt.compare(password, cuenta?.passwordHash ?? DUMMY_HASH);

    if (!cuenta || !passwordValida || cuenta.estado !== 'activo') {
        throw new AppError(401, 'Usuario o contraseña incorrectos');
    }

    const token = jwt.sign({}, env.jwtSecret, {
        algorithm: 'HS256',
        subject: String(cuenta.id),
        expiresIn: env.jwtExpiresIn,
    });

    return {
        token,
        usuario: { id: cuenta.id, nombre: cuenta.nombre, usuario: cuenta.usuario, rol: cuenta.rol },
    };
}
