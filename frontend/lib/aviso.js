// Mensaje que sobrevive a una navegación (por ejemplo "Proveedor creado").
const CLAVE = 'aviso';

export function guardarAviso(mensaje) {
    try {
        sessionStorage.setItem(CLAVE, mensaje);
    } catch {
        // Sin almacenamiento disponible: el aviso simplemente no se muestra.
    }
}

export function tomarAviso() {
    try {
        const mensaje = sessionStorage.getItem(CLAVE);
        sessionStorage.removeItem(CLAVE);
        return mensaje;
    } catch {
        return null;
    }
}
