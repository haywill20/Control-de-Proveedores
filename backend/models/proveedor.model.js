import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const Proveedor = sequelize.define('Proveedor', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    codigo: { type: DataTypes.STRING(20), unique: true },
    nombres: { type: DataTypes.STRING(100), allowNull: false },
    apellidos: { type: DataTypes.STRING(100), allowNull: false },
    cedula: { type: DataTypes.STRING(20), unique: true },
    telefono: DataTypes.STRING(20),
    telefonoSecundario: { type: DataTypes.STRING(20), field: 'telefono_secundario' },
    direccion: DataTypes.TEXT,
    comunidad: DataTypes.STRING(100),
    observaciones: DataTypes.TEXT,
    estado: { type: DataTypes.ENUM('activo', 'inactivo'), defaultValue: 'activo' },
}, {
    tableName: 'proveedores',
    createdAt: 'fecha_registro',
    updatedAt: 'fecha_actualizacion',
});
