const REQUIRED_VARIABLES = ['DB_HOST', 'DB_NAME', 'DB_USER', 'JWT_SECRET'];
const MIN_SECRET_LENGTH = 32;

const missingVariables = REQUIRED_VARIABLES.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
    throw new Error(`Faltan variables de entorno: ${missingVariables.join(', ')}`);
}

if (process.env.JWT_SECRET.length < MIN_SECRET_LENGTH) {
    throw new Error(`JWT_SECRET debe tener al menos ${MIN_SECRET_LENGTH} caracteres`);
}

export const env = {
    port: Number(process.env.PORT) || 3000,
    db: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306,
        name: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD ?? '',
    },
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
    // Lista separada por comas. Vacía: ningún navegador de otro origen puede acceder.
    corsOrigins: (process.env.CORS_ORIGIN || '')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
};
