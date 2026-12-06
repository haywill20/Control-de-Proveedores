import { app } from './app.js';
import { sequelize } from './config/db.js';
import { env } from './config/env.js';

try {
    await sequelize.authenticate();
    app.listen(env.port, (error) => {
        if (error) throw error;
        console.log(`API escuchando en http://localhost:${env.port}`);
    });
} catch (error) {
    console.error(`No se pudo iniciar el servidor: ${error.original?.code ?? error.message}`);
    process.exit(1);
}
