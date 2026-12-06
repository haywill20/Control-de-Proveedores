import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

export const ROLES = Object.freeze({ ADMIN: 'admin', OPERADOR: 'operador' });

export const Usuario = sequelize.define('Usuario', {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true },
    nombre: { type: DataTypes.STRING(150), allowNull: false },
    usuario: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    passwordHash: { type: DataTypes.STRING(100), allowNull: false, field: 'password_hash' },
    rol: { type: DataTypes.ENUM(...Object.values(ROLES)), allowNull: false },
    estado: { type: DataTypes.ENUM('activo', 'inactivo'), defaultValue: 'activo' },
}, {
    tableName: 'usuarios',
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
