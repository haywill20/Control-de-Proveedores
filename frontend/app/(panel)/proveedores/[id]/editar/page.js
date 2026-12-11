'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Alert, AppContent, Card, Spinner } from '@adminlte/react';
import ProveedorForm from '@/components/ProveedorForm';
import { guardarAviso } from '@/lib/aviso';
import { nombreCompleto } from '@/lib/formato';
import { leerError } from '@/services/api';
import { actualizarProveedor, obtenerProveedor } from '@/services/proveedor.service';

export default function EditarProveedorPage() {
    const { id } = useParams();
    const router = useRouter();
    const [proveedor, setProveedor] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [errores, setErrores] = useState({});

    useEffect(() => {
        document.title = 'Editar proveedor · Control de Proveedores';

        obtenerProveedor(id)
            .then(setProveedor)
            .catch((e) => setError(leerError(e).mensaje));
    }, [id]);

    async function guardar(datos) {
        setEnviando(true);
        setError('');
        setErrores({});

        try {
            const actualizado = await actualizarProveedor(id, datos);

            guardarAviso(`Los datos de ${nombreCompleto(actualizado)} fueron actualizados`);
            router.push('/proveedores');
        } catch (e) {
            const detalle = leerError(e);

            setError(detalle.mensaje);
            setErrores(detalle.errores);
            setEnviando(false);
        }
    }

    return (
        <AppContent title="Editar proveedor"
            breadcrumbs={[{ label: 'Inicio' }, { label: 'Proveedores' }, { label: 'Editar' }]}>
            {error && <Alert theme="danger" icon="bi-exclamation-triangle">{error}</Alert>}
            {!proveedor && !error && <Spinner theme="primary" />}

            {proveedor && (
                <Card title={`${proveedor.codigo ?? ''} · ${nombreCompleto(proveedor)}`} theme="primary" variant="outline">
                    <ProveedorForm inicial={proveedor} onGuardar={guardar} enviando={enviando} errores={errores}
                        textoBoton="Guardar cambios" cancelarHref={`/proveedores/${proveedor.id}`} />
                </Card>
            )}
        </AppContent>
    );
}
