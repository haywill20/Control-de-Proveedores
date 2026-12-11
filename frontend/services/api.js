import axios from 'axios';
import { API_URL } from '@/lib/config';

const CLAVE_SESION = 'sesion';

export function leerSesion() {
    try {
        return JSON.parse(sessionStorage.getItem(CLAVE_SESION));
    } catch {
        return null;
    }
}

export function guardarSesion(sesion) {
    sessionStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
}

export function borrarSesion() {
    sessionStorage.removeItem(CLAVE_SESION);
}

export const api = axios.create({ baseURL: API_URL, timeout: 15000 });

api.interceptors.request.use((config) => {
    const sesion = leerSesion();

    if (sesion?.token) config.headers.Authorization = `Bearer ${sesion.token}`;

    return config;
});

api.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
        const esLogin = error.config?.url?.includes('/auth/login');

        // Token vencido o usuario desactivado: se vuelve al inicio de sesión.
        if (error.response?.status === 401 && !esLogin) {
            borrarSesion();
            window.location.assign('/login');
        }

        return Promise.reject(error);
    },
);

/**
 * Convierte un error de Axios en un mensaje y un mapa campo -> mensaje.
 *
 * @param {Error} error - Error recibido de la API.
 * @returns {{ mensaje: string, errores: Object<string, string> }}
 */
export function leerError(error) {
    if (!error.response) {
        return { mensaje: 'No se pudo conectar con el servidor', errores: {} };
    }

    const { message, errors = [] } = error.response.data ?? {};
    const errores = Object.fromEntries(errors.map(({ campo, mensaje }) => [campo, mensaje]));

    return { mensaje: message || 'Ocurrió un error inesperado', errores };
}
