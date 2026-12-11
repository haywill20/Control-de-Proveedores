export function nombreCompleto(proveedor) {
    return `${proveedor.nombres} ${proveedor.apellidos}`;
}

export function formatearFecha(iso) {
    return new Date(iso).toLocaleString('es-NI', { dateStyle: 'medium', timeStyle: 'short' });
}
