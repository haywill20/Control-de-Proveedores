import { rateLimit } from 'express-rate-limit';

const FIFTEEN_MINUTES = 15 * 60 * 1000;
const MAX_REQUESTS = 300;
const MAX_LOGIN_ATTEMPTS = 5;

function crearLimite(options) {
    return rateLimit({
        windowMs: FIFTEEN_MINUTES,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
        ...options,
    });
}

export const limiteGeneral = crearLimite({
    limit: MAX_REQUESTS,
    message: { success: false, message: 'Demasiadas solicitudes, intente más tarde', errors: [] },
});

export const limiteLogin = crearLimite({
    limit: MAX_LOGIN_ATTEMPTS,
    skipSuccessfulRequests: true,
    message: { success: false, message: 'Demasiados intentos, espere 15 minutos', errors: [] },
});
