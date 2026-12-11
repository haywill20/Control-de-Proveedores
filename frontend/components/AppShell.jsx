'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DashboardLayout, Spinner } from '@adminlte/react';
import { useAuth } from '@/context/AuthContext';
import { menuItems } from '@/lib/menu';

const ROLES = { admin: 'Administrador', operador: 'Operador' };

// Evita repetir "Administrador - Administrador" cuando el nombre coincide con el rol.
function rolVisible({ nombre, rol }) {
    const texto = ROLES[rol] ?? rol;

    return texto.toLowerCase() === nombre.toLowerCase() ? undefined : texto;
}

function EnlaceInterno({ href, children, ...resto }) {
    return <Link href={href} {...resto}>{children}</Link>;
}

export default function AppShell({ children }) {
    const router = useRouter();
    const { sesion, cargando, logout } = useAuth();

    useEffect(() => {
        if (!cargando && !sesion) router.replace('/login');
    }, [cargando, sesion, router]);

    // El menú de usuario de la plantilla trae un enlace "Sign out" fijo: se le conecta el cierre de sesión.
    useEffect(() => {
        function alHacerClic(evento) {
            if (evento.target.closest('.user-footer a.btn-outline-danger')) {
                evento.preventDefault();
                logout();
            }
        }

        document.addEventListener('click', alHacerClic);

        return () => document.removeEventListener('click', alHacerClic);
    }, [logout]);

    if (cargando || !sesion) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Spinner theme="primary" />
            </div>
        );
    }

    return (
        <DashboardLayout
            menuItems={menuItems}
            logo={<><b>Control</b> de Proveedores</>}
            user={{
                name: sesion.usuario.nombre,
                image: '/img/avatar.png',
                role: rolVisible(sesion.usuario),
            }}
            linkComponent={EnlaceInterno}
            fixedHeader
            fixedSidebar
            colorModeToggle
        >
            {children}
        </DashboardLayout>
    );
}
