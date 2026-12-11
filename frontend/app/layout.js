import { colorModeInitScript } from '@adminlte/react';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import '@fontsource/source-sans-3/700.css';
import '@adminlte/react/css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './globals.css';
import BootstrapJs from '@/components/BootstrapJs';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
    title: { default: 'Control de Proveedores', template: '%s · Control de Proveedores' },
    description: 'Administración de proveedores, préstamos y abonos',
};

export default function RootLayout({ children }) {
    return (
        <html lang="es" suppressHydrationWarning>
            <head>
                {/* Aplica el modo claro u oscuro guardado antes de pintar, para evitar parpadeos. */}
                <script dangerouslySetInnerHTML={{ __html: colorModeInitScript }} />
            </head>
            <body>
                <AuthProvider>{children}</AuthProvider>
                <BootstrapJs />
            </body>
        </html>
    );
}
