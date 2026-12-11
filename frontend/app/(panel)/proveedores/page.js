'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Alert, AppContent, Button, Card, Modal, Pagination, Select, Spinner, Table } from '@adminlte/react';
import EstadoBadge from '@/components/EstadoBadge';
import { useAuth } from '@/context/AuthContext';
import { ROL_ADMIN } from '@/lib/config';
import { tomarAviso } from '@/lib/aviso';
import { nombreCompleto } from '@/lib/formato';
import { leerError } from '@/services/api';
import { cambiarEstadoProveedor, darDeBajaProveedor, listarProveedores } from '@/services/proveedor.service';

const POR_PAGINA = 10;
const ESTADOS = [
    { value: '', label: 'Todos los estados' },
    { value: 'activo', label: 'Activos' },
    { value: 'inactivo', label: 'Inactivos' },
];

export default function ProveedoresPage() {
    const { sesion } = useAuth();
    const esAdmin = sesion?.usuario.rol === ROL_ADMIN;

    const [filtros, setFiltros] = useState({ buscar: '', estado: '', pagina: 1 });
    const [buscarAplicado, setBuscarAplicado] = useState('');
    const [listo, setListo] = useState(false);
    const [resultado, setResultado] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [aviso, setAviso] = useState('');
    const [seleccionado, setSeleccionado] = useState(null);

    // Estado inicial desde la URL (enlaces del inicio) y mensaje pendiente de otra pantalla.
    useEffect(() => {
        document.title = 'Proveedores · Control de Proveedores';

        const estado = new URLSearchParams(window.location.search).get('estado');
        if (estado === 'activo' || estado === 'inactivo') setFiltros((f) => ({ ...f, estado }));

        setAviso(tomarAviso() ?? '');
        setListo(true);
    }, []);

    // Espera a que el usuario deje de escribir antes de consultar.
    useEffect(() => {
        const temporizador = setTimeout(() => {
            setBuscarAplicado(filtros.buscar.trim());
            setFiltros((f) => (f.pagina === 1 ? f : { ...f, pagina: 1 }));
        }, 400);

        return () => clearTimeout(temporizador);
    }, [filtros.buscar]);

    const cargar = useCallback(async () => {
        setCargando(true);
        setError('');

        try {
            setResultado(await listarProveedores({
                pagina: filtros.pagina,
                limite: POR_PAGINA,
                estado: filtros.estado || undefined,
                buscar: buscarAplicado || undefined,
            }));
        } catch (e) {
            setError(leerError(e).mensaje);
        } finally {
            setCargando(false);
        }
    }, [filtros.pagina, filtros.estado, buscarAplicado]);

    useEffect(() => {
        if (listo) cargar();
    }, [listo, cargar]);

    useEffect(() => {
        if (!aviso) return undefined;

        const temporizador = setTimeout(() => setAviso(''), 5000);

        return () => clearTimeout(temporizador);
    }, [aviso]);

    async function cambiarEstado(proveedor, accion, mensaje) {
        setError('');

        try {
            await accion();
            setAviso(mensaje);
            await cargar();
        } catch (e) {
            setError(leerError(e).mensaje);
        }
    }

    const darDeBaja = () => cambiarEstado(
        seleccionado,
        () => darDeBajaProveedor(seleccionado.id),
        `${nombreCompleto(seleccionado)} fue dado de baja`,
    );

    const reactivar = (proveedor) => cambiarEstado(
        proveedor,
        () => cambiarEstadoProveedor(proveedor.id, 'activo'),
        `${nombreCompleto(proveedor)} fue reactivado`,
    );

    const columnas = [
        { key: 'codigo', header: 'Código', render: (p) => p.codigo ?? '—' },
        { key: 'nombre', header: 'Nombre', render: (p) => <Link href={`/proveedores/${p.id}`}>{nombreCompleto(p)}</Link> },
        { key: 'cedula', header: 'Cédula', render: (p) => p.cedula ?? '—' },
        { key: 'telefono', header: 'Teléfono', render: (p) => p.telefono ?? '—' },
        { key: 'comunidad', header: 'Comunidad', render: (p) => p.comunidad ?? '—' },
        { key: 'estado', header: 'Estado', render: (p) => <EstadoBadge estado={p.estado} /> },
        {
            key: 'acciones',
            header: 'Acciones',
            align: 'end',
            render: (p) => (
                <div className="btn-group btn-group-sm">
                    <Link href={`/proveedores/${p.id}`} className="btn btn-outline-secondary" title="Ver">
                        <i className="bi bi-eye"></i>
                    </Link>
                    <Link href={`/proveedores/${p.id}/editar`} className="btn btn-outline-primary" title="Editar">
                        <i className="bi bi-pencil"></i>
                    </Link>
                    {esAdmin && p.estado === 'activo' && (
                        <button type="button" className="btn btn-outline-danger" title="Dar de baja"
                            data-bs-toggle="modal" data-bs-target="#confirmar-baja" onClick={() => setSeleccionado(p)}>
                            <i className="bi bi-person-dash"></i>
                        </button>
                    )}
                    {esAdmin && p.estado === 'inactivo' && (
                        <button type="button" className="btn btn-outline-success" title="Reactivar" onClick={() => reactivar(p)}>
                            <i className="bi bi-person-check"></i>
                        </button>
                    )}
                </div>
            ),
        },
    ];

    const paginacion = resultado?.paginacion;

    return (
        <AppContent title="Proveedores" breadcrumbs={[{ label: 'Inicio' }, { label: 'Proveedores' }]}>
            {aviso && <Alert theme="success" icon="bi-check-circle">{aviso}</Alert>}
            {error && <Alert theme="danger" icon="bi-exclamation-triangle">{error}</Alert>}

            <Card
                title={paginacion ? `${paginacion.total} proveedor(es)` : 'Proveedores'}
                theme="primary"
                variant="outline"
                tools={<Link href="/proveedores/nuevo" className="btn btn-sm btn-primary">
                    <i className="bi bi-person-plus me-1"></i>Nuevo proveedor
                </Link>}
            >
                <div className="row g-2 mb-3">
                    <div className="col-md-8">
                        <div className="input-group">
                            <span className="input-group-text"><i className="bi bi-search"></i></span>
                            <input type="search" className="form-control" maxLength={100} value={filtros.buscar}
                                placeholder="Buscar por nombre, cédula, teléfono, código o comunidad"
                                aria-label="Buscar proveedor"
                                onChange={(e) => setFiltros((f) => ({ ...f, buscar: e.target.value }))} />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <Select name="estado" fgroupClass="mb-0" options={ESTADOS} value={filtros.estado}
                            aria-label="Filtrar por estado"
                            onChange={(e) => setFiltros((f) => ({ ...f, estado: e.target.value, pagina: 1 }))} />
                    </div>
                </div>

                {cargando && !resultado ? <Spinner theme="primary" /> : (
                    <div style={{ opacity: cargando ? 0.6 : 1 }}>
                        <Table columns={columnas} data={resultado?.proveedores ?? []} rowKey={(p) => p.id}
                            hover responsive emptyMessage="No hay proveedores que coincidan con la búsqueda" />
                    </div>
                )}

                {paginacion && paginacion.totalPaginas > 1 && (
                    <Pagination page={paginacion.pagina} totalPages={paginacion.totalPaginas} align="end"
                        onPageChange={(pagina) => setFiltros((f) => ({ ...f, pagina }))} />
                )}
            </Card>

            <Modal id="confirmar-baja" title="Dar de baja proveedor" centered
                footer={<>
                    <Button theme="secondary" outline data-bs-dismiss="modal">Cancelar</Button>
                    <Button theme="danger" data-bs-dismiss="modal" onClick={darDeBaja}>Dar de baja</Button>
                </>}>
                {seleccionado && (
                    <p className="mb-0">
                        ¿Dar de baja a <strong>{nombreCompleto(seleccionado)}</strong>? No se borra: queda
                        como inactivo y se puede reactivar después.
                    </p>
                )}
            </Modal>
        </AppContent>
    );
}
