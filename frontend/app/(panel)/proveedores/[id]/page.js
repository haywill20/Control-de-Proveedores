'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Alert, AppContent, Card, Spinner } from '@adminlte/react';
import EstadoBadge from '@/components/EstadoBadge';
import { formatearFecha, nombreCompleto } from '@/lib/formato';
import { leerError } from '@/services/api';
import { obtenerProveedor } from '@/services/proveedor.service';

function Dato({ etiqueta, valor }) {
    return (
        <div className="col-md-4 mb-3">
            <div className="text-secondary small">{etiqueta}</div>
            <div>{valor || '—'}</div>
        </div>
    );
}

export default function ProveedorDetallePage() {
    const { id } = useParams();
    const [proveedor, setProveedor] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'Proveedor · Control de Proveedores';

        obtenerProveedor(id)
            .then(setProveedor)
            .catch((e) => setError(leerError(e).mensaje));
    }, [id]);

    return (
        <AppContent title="Detalle del proveedor"
            breadcrumbs={[{ label: 'Inicio' }, { label: 'Proveedores' }, { label: 'Detalle' }]}>
            {error && <Alert theme="danger" icon="bi-exclamation-triangle">{error}</Alert>}
            {!proveedor && !error && <Spinner theme="primary" />}

            {proveedor && (
                <Card
                    title={`${proveedor.codigo ?? ''} · ${nombreCompleto(proveedor)}`}
                    theme="primary"
                    variant="outline"
                    tools={<EstadoBadge estado={proveedor.estado} />}
                    footer={<div className="d-flex gap-2">
                        <Link href={`/proveedores/${proveedor.id}/editar`} className="btn btn-primary">
                            <i className="bi bi-pencil me-2"></i>Editar
                        </Link>
                        <Link href="/proveedores" className="btn btn-outline-secondary">Volver</Link>
                    </div>}
                >
                    <div className="row">
                        <Dato etiqueta="Cédula" valor={proveedor.cedula} />
                        <Dato etiqueta="Teléfono" valor={proveedor.telefono} />
                        <Dato etiqueta="Teléfono secundario" valor={proveedor.telefonoSecundario} />
                        <Dato etiqueta="Comunidad" valor={proveedor.comunidad} />
                        <Dato etiqueta="Registrado" valor={formatearFecha(proveedor.fecha_registro)} />
                        <Dato etiqueta="Última actualización" valor={formatearFecha(proveedor.fecha_actualizacion)} />
                        <div className="col-12 mb-3">
                            <div className="text-secondary small">Dirección</div>
                            <div style={{ whiteSpace: 'pre-wrap' }}>{proveedor.direccion || '—'}</div>
                        </div>
                        <div className="col-12">
                            <div className="text-secondary small">Observaciones</div>
                            <div style={{ whiteSpace: 'pre-wrap' }}>{proveedor.observaciones || '—'}</div>
                        </div>
                    </div>
                </Card>
            )}
        </AppContent>
    );
}
