import { AppError } from '../utils/appError.js';

const CEDULA_PATTERN = /^\d{3}-\d{6}-\d{4}[A-Z]$/;
const TELEFONO_PATTERN = /^\+?[\d\s-]{8,20}$/;
const MAX_PASSWORD_BYTES = 72; // bcrypt ignora lo que pase de este límite.

const CAMPOS_PROVEEDOR = {
    nombres: { required: true, max: 100 },
    apellidos: { required: true, max: 100 },
    cedula: {
        max: 20,
        uppercase: true,
        pattern: CEDULA_PATTERN,
        hint: 'use el formato 001-010190-0001A',
    },
    telefono: { max: 20, pattern: TELEFONO_PATTERN, hint: 'use al menos 8 dígitos' },
    telefonoSecundario: { max: 20, pattern: TELEFONO_PATTERN, hint: 'use al menos 8 dígitos' },
    direccion: { max: 500 },
    comunidad: { max: 100 },
    observaciones: { max: 1000 },
};

function esObjeto(value) {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validarProveedor(req, res, next) {
    if (!esObjeto(req.body)) {
        throw new AppError(400, 'Envíe los datos como un objeto JSON');
    }

    const errors = Object.keys(req.body)
        .filter((campo) => !Object.hasOwn(CAMPOS_PROVEEDOR, campo))
        .map((campo) => ({ campo, mensaje: 'Campo no permitido' }));
    const datos = {};

    for (const [campo, regla] of Object.entries(CAMPOS_PROVEEDOR)) {
        let valor = req.body[campo] ?? '';

        if (typeof valor !== 'string') {
            errors.push({ campo, mensaje: 'Debe ser texto' });
            continue;
        }

        valor = valor.trim();
        if (regla.uppercase) valor = valor.toUpperCase();

        if (!valor) {
            if (regla.required) errors.push({ campo, mensaje: 'Es obligatorio' });
        } else if (valor.length > regla.max) {
            errors.push({ campo, mensaje: `Máximo ${regla.max} caracteres` });
        } else if (regla.pattern && !regla.pattern.test(valor)) {
            errors.push({ campo, mensaje: `Formato inválido: ${regla.hint}` });
        } else {
            datos[campo] = valor;
        }
    }

    if (errors.length > 0) {
        throw new AppError(422, 'Datos no válidos', errors);
    }

    // Solo pasan los campos permitidos: el cliente no puede fijar id, código ni estado.
    req.body = datos;
    next();
}

export function validarLogin(req, res, next) {
    const { usuario, password } = esObjeto(req.body) ? req.body : {};

    if (typeof usuario !== 'string' || typeof password !== 'string'
        || !usuario.trim() || !password
        || usuario.length > 50 || Buffer.byteLength(password) > MAX_PASSWORD_BYTES) {
        throw new AppError(422, 'Usuario y contraseña son obligatorios');
    }

    req.body = { usuario: usuario.trim(), password };
    next();
}
