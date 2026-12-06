/** Error esperado, cuyo mensaje sí puede mostrarse al cliente. */
export class AppError extends Error {
    constructor(statusCode, message, errors = []) {
        super(message);
        this.statusCode = statusCode;
        this.errors = errors;
    }
}
