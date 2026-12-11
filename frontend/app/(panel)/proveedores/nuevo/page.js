'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, AppContent, Card } from '@adminlte/react';
import ProveedorForm from '@/components/ProveedorForm';
import { guardarAviso } from '@/lib/aviso';
import { nombreCompleto } from '@/lib/formato';
import { leerError } from '@/services/api';
import { crearProveedor } from '@/services/proveedor.service';

export default function NuevoProveedorPage() {
    const router = useRouter();
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');
    const [errores, setErrores] = useState({});

    useEffect(() => {
        document.title = 'Nuevo proveedor · Control de Proveedores';
    }, []);

    async function guardar(datos) {
        setEnviando(true);
        setError('');
        setErrores({});

        try {
            const proveedor = await crearProveedor(datos);

            guardarAviso(`${nombreCompleto(proveedor)} fue registrado con el código ${proveedor.codigo}`);
            router.push('/proveedores');
        } catch (e) {
            const detalle = leerError(e);

            setError(detalle.mensaje);
            setErrores(detalle.errores);
            setEnviando(false);
        }
    }

    return (
        <AppContent title="Nuevo proveedor"
            breadcrumbs={[{ label: 'Inicio' }, { label: 'Proveedores' }, { label: 'Nuevo' }]}>
            {error && <Alert theme="danger" icon="bi-exclamation-triangle">{error}</Alert>}

            <Card title="Datos del proveedor" theme="primary" variant="outline">
                <ProveedorForm onGuardar={guardar} enviando={enviando} errores={errores}
                    textoBoton="Registrar proveedor" cancelarHref="/proveedores" />
            </Card>
        </AppContent>
    );
}
