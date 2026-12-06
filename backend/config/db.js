import { Sequelize } from 'sequelize';
import { env } from './env.js';

const isLocalDatabase = ['127.0.0.1', 'localhost', '::1'].includes(env.db.host);

export const sequelize = new Sequelize(env.db.name, env.db.user, env.db.password, {
    host: env.db.host,
    port: env.db.port,
    dialect: 'mysql',
    logging: false, // Evita registrar datos personales en los logs.
    dialectOptions: {
        // Solo en local: por red, un intermediario podría capturar la contraseña.
        allowPublicKeyRetrieval: isLocalDatabase,
    },
});