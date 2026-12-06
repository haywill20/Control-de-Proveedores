import { AppError } from '../utils/appError.js';

export function rutaNoEncontrada(req, res) {
    res.status(404).json({ success: false, message: 'Recurso no encontrado', errors: [] });
}

// Express reconoce el manejador de errores por sus cuatro parámetros.
export function manejarErrores(error, req, res, next) {
    if (error instanceof AppError) {
        return res.status(error.statusCode)
            .json({ success: false, message: error.message, errors: error.errors });
    }

    // Errores del lector de JSON (cuerpo mal formado o demasiado grande).
    if (error.type && error.status >= 400 && error.status < 500) {
        return res.status(error.status)
            .json({ success: false, message: 'Solicitud incorrecta', errors: [] });
    }

    // El detalle queda solo en el servidor y sin los datos enviados.
    console.error(`${req.method} ${req.path} - ${error.name}: ${error.original?.code ?? error.message}`);

    return res.status(500).json({ success: false, message: 'Error interno del servidor', errors: [] });
}
