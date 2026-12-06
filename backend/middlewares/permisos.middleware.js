import { AppError } from '../utils/appError.js';

export function permitirRoles(...roles) {
    return function verificarRol(req, res, next) {
        if (!roles.includes(req.usuario?.rol)) {
            throw new AppError(403, 'No tiene permisos para realizar esta operación');
        }

        next();
    };
}
