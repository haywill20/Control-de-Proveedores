'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Alert, AppContent, Card, SmallBox, Spinner } from '@adminlte/react';
import { leerError } from '@/services/api';
import { listarProveedores } from '@/services/proveedor.service';

export default function InicioPage() {
    const [totales, setTotales] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'Inicio · Control de Proveedores';

        const total = async (estado) => (await listarProveedores({ estado, limite: 1 })).paginacion.total;

        Promise.all([total('activo'), total('inactivo')])
            .then(([activos, inactivos]) => setTotales({ activos, inactivos }))
            .catch((e) => setError(leerError(e).mensaje));
    }, []);

    return (
        <AppContent title="Inicio" breadcrumbs={[{ label: 'Inicio' }]}>
            {error && <Alert theme="danger">{error}</Alert>}
            {!totales && !error && <Spinner theme="primary" />}

            {totales && (
                <div className="row">
                    <div className="col-lg-4 col-sm-6">
                        <SmallBox title={totales.activos} text="Proveedores activos" theme="success"
                            icon={<i className="small-box-icon bi bi-people-fill"></i>}
                            url="/proveedores?estado=activo" urlText="Ver proveedores" />
                    </div>
                    <div className="col-lg-4 col-sm-6">
                        <SmallBox title={totales.inactivos} text="Proveedores dados de baja" theme="secondary"
                            icon={<i className="small-box-icon bi bi-person-dash-fill"></i>}
                            url="/proveedores?estado=inactivo" urlText="Ver proveedores" />
                    </div>
                    <div className="col-lg-4 col-sm-6">
                        <SmallBox title={totales.activos + totales.inactivos} text="Total registrados" theme="primary"
                            icon={<i className="small-box-icon bi bi-person-lines-fill"></i>}
                            url="/proveedores" urlText="Ver proveedores" />
                    </div>
                </div>
            )}

            <Card title="Accesos rápidos" theme="primary" variant="outline">
                <Link href="/proveedores/nuevo" className="btn btn-primary me-2">
                    <i className="bi bi-person-plus me-2"></i>Registrar proveedor
                </Link>
                <Link href="/proveedores" className="btn btn-outline-secondary">
                    <i className="bi bi-people me-2"></i>Ver proveedores
                </Link>
            </Card>
        </AppContent>
    );
}
