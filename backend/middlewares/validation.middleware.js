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

export function validarIdProveedor(req, res, next) {
    // Debe ser un entero positivo que quepa en el BIGINT de la base.
    if (!/^[1-9]\d{0,17}$/.test(req.params.id)) {
        throw new AppError(422, 'Datos no válidos', [{ campo: 'id', mensaje: 'Debe ser un número entero positivo' }]);
    }

    next();
}

export function validarEstadoProveedor(req, res, next) {
    const estado = esObjeto(req.body) ? req.body.estado : undefined;

    if (!['activo', 'inactivo'].includes(estado)) {
        throw new AppError(422, 'Datos no válidos', [{ campo: 'estado', mensaje: 'Use activo o inactivo' }]);
    }

    req.body = { estado };
    next();
}

const LIMITE_POR_DEFECTO = 20;
const LIMITE_MAXIMO = 100;

export function validarConsultaProveedores(req, res, next) {
    const { estado, buscar, pagina = '1', limite = String(LIMITE_POR_DEFECTO) } = req.query;
    const errors = [];

    if (estado !== undefined && !['activo', 'inactivo'].includes(estado)) {
        errors.push({ campo: 'estado', mensaje: 'Use activo o inactivo' });
    }

    if (buscar !== undefined && (typeof buscar !== 'string' || buscar.length > 100)) {
        errors.push({ campo: 'buscar', mensaje: 'Máximo 100 caracteres' });
    }

    if (!/^\d+$/.test(pagina) || Number(pagina) < 1 || Number(pagina) > 1e6) {
        errors.push({ campo: 'pagina', mensaje: 'Debe ser un entero mayor a 0' });
    }

    if (!/^\d+$/.test(limite) || Number(limite) < 1 || Number(limite) > LIMITE_MAXIMO) {
        errors.push({ campo: 'limite', mensaje: `Debe estar entre 1 y ${LIMITE_MAXIMO}` });
    }

    if (errors.length > 0) {
        throw new AppError(422, 'Datos no válidos', errors);
    }

    // req.query es de solo lectura en Express 5, por eso se usa otra propiedad.
    req.consulta = {
        estado,
        buscar: buscar?.trim() || undefined,
        pagina: Number(pagina),
        limite: Number(limite),
    };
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
