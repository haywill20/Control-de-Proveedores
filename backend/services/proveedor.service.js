import { Op, UniqueConstraintError } from 'sequelize';
import { sequelize } from '../config/db.js';
import { Proveedor } from '../models/proveedor.model.js';
import { AppError } from '../utils/appError.js';

/**
 * Registra un proveedor y le asigna su código (PROV-001, PROV-002...).
 *
 * @param {Object} datos - Datos ya validados del proveedor.
 * @returns {Promise<Object>} Proveedor registrado.
 */
export async function crearProveedor(datos) {
    try {
        // El código sale del id, así dos registros simultáneos no pueden repetirlo.
        return await sequelize.transaction(async (transaction) => {
            const proveedor = await Proveedor.create(datos, { transaction });
            const codigo = `PROV-${String(proveedor.id).padStart(3, '0')}`;

            await proveedor.update({ codigo }, { transaction });
            await proveedor.reload({ transaction });

            return proveedor;
        });
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            const mensaje = Object.keys(error.fields ?? {}).includes('cedula')
                ? 'Ya existe un proveedor con esa cédula'
                : 'Ya existe un proveedor con ese código';
            throw new AppError(409, mensaje);
        }

        throw error;
    }
}

// Escapa los comodines de LIKE para que la búsqueda sea literal.
const escaparLike = (texto) => texto.replace(/[\\%_]/g, '\\$&');

/**
 * Lista proveedores con filtros y paginación.
 *
 * @param {Object} consulta - Filtros ya validados (estado, buscar, pagina, limite).
 * @returns {Promise<Object>} Proveedores de la página y datos de paginación.
 */
export async function listarProveedores({ estado, buscar, pagina, limite }) {
    const where = {};

    if (estado) where.estado = estado;

    if (buscar) {
        const patron = `%${escaparLike(buscar)}%`;
        where[Op.or] = ['nombres', 'apellidos', 'codigo', 'cedula', 'telefono', 'comunidad']
            .map((campo) => ({ [campo]: { [Op.like]: patron } }));
    }

    const { count, rows } = await Proveedor.findAndCountAll({
        where,
        order: [['id', 'ASC']],
        limit: limite,
        offset: (pagina - 1) * limite,
    });

    return {
        proveedores: rows,
        paginacion: { pagina, limite, total: count, totalPaginas: Math.ceil(count / limite) },
    };
}

const CAMPOS_EDITABLES = ['nombres', 'apellidos', 'cedula', 'telefono', 'telefonoSecundario',
    'direccion', 'comunidad', 'observaciones'];

async function buscarProveedorOFallar(id, options = {}) {
    const proveedor = await Proveedor.findByPk(id, options);

    if (!proveedor) throw new AppError(404, 'Proveedor no encontrado');

    return proveedor;
}

/**
 * Obtiene un proveedor por su id.
 *
 * @param {string} id - Id del proveedor.
 * @returns {Promise<Object>} Proveedor encontrado.
 */
export function obtenerProveedor(id) {
    return buscarProveedorOFallar(id);
}

/**
 * Reemplaza los datos editables de un proveedor. Los campos omitidos quedan vacíos.
 * El código y el estado no se modifican aquí.
 *
 * @param {string} id - Id del proveedor.
 * @param {Object} datos - Datos ya validados.
 * @returns {Promise<Object>} Proveedor actualizado.
 */
export async function actualizarProveedor(id, datos) {
    const proveedor = await buscarProveedorOFallar(id);
    const valores = Object.fromEntries(CAMPOS_EDITABLES.map((campo) => [campo, datos[campo] ?? null]));

    try {
        return await proveedor.update(valores);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            throw new AppError(409, 'Ya existe un proveedor con esa cédula');
        }

        throw error;
    }
}

/**
 * Cambia el estado de un proveedor (activo o inactivo).
 *
 * @param {string} id - Id del proveedor.
 * @param {string} estado - Nuevo estado.
 * @returns {Promise<Object>} Proveedor actualizado.
 */
export async function cambiarEstadoProveedor(id, estado) {
    const proveedor = await buscarProveedorOFallar(id);

    return proveedor.update({ estado });
}
