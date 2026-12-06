import bcrypt from 'bcrypt';
import { sequelize } from '../config/db.js';
import { ROLES, Usuario } from '../models/UsuarioModel.js';
import { SALT_ROUNDS } from '../services/AuthService.js';

const { ADMIN_USUARIO, ADMIN_PASSWORD, ADMIN_NOMBRE = 'Administrador' } = process.env;

try {
    if (!ADMIN_USUARIO || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 7
        || Buffer.byteLength(ADMIN_PASSWORD) > 72) {
        throw new Error('Defina ADMIN_USUARIO y ADMIN_PASSWORD (de 7 a 72 caracteres) en .env');
    }

    if (await Usuario.findOne({ where: { usuario: ADMIN_USUARIO } })) {
        console.log('El usuario ya existe, no se modificó');
    } else {
        await Usuario.create({
            nombre: ADMIN_NOMBRE,
            usuario: ADMIN_USUARIO,
            passwordHash: await bcrypt.hash(ADMIN_PASSWORD, SALT_ROUNDS),
            rol: ROLES.ADMIN,
        });
        console.log('Administrador creado');
    }
} catch (error) {
    console.error(error.original?.code ?? error.message);
    process.exitCode = 1;
} finally {
    await sequelize.close();
}
