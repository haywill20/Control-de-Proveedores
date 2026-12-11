import { api } from './api';

export async function listarProveedores(parametros) {
    const { data } = await api.get('/proveedores', { params: parametros });

    return data.data;
}

export async function obtenerProveedor(id) {
    const { data } = await api.get(`/proveedores/${id}`);

    return data.data;
}

export async function crearProveedor(datos) {
    const { data } = await api.post('/proveedores', datos);

    return data.data;
}

export async function actualizarProveedor(id, datos) {
    const { data } = await api.put(`/proveedores/${id}`, datos);

    return data.data;
}

export async function cambiarEstadoProveedor(id, estado) {
    const { data } = await api.patch(`/proveedores/${id}/estado`, { estado });

    return data.data;
}

export async function darDeBajaProveedor(id) {
    const { data } = await api.delete(`/proveedores/${id}`);

    return data.data;
}
