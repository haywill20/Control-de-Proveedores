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
