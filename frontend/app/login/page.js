'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Alert, AuthLayout, Button, Input } from '@adminlte/react';
import { useAuth } from '@/context/AuthContext';
import { leerError } from '@/services/api';

export default function LoginPage() {
    const router = useRouter();
    const { sesion, cargando, login } = useAuth();
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        document.title = 'Iniciar sesión · Control de Proveedores';
    }, []);

    useEffect(() => {
        if (!cargando && sesion) router.replace('/');
    }, [cargando, sesion, router]);

    async function enviar(evento) {
        evento.preventDefault();
        setError('');
        setEnviando(true);

        try {
            await login(usuario.trim(), password);
            router.replace('/');
        } catch (e) {
            setError(leerError(e).mensaje);
            setEnviando(false);
        }
    }

    return (
        <AuthLayout authType="login" logo={<><b>Control</b> de Proveedores</>}>
            <p className="login-box-msg">Inicie sesión para continuar</p>

            {error && <Alert theme="danger">{error}</Alert>}

            <form onSubmit={enviar}>
                <Input name="usuario" label="Usuario" value={usuario} autoComplete="username" autoFocus
                    onChange={(e) => setUsuario(e.target.value)} />
                <Input name="password" label="Contraseña" type="password" value={password}
                    autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} />
                <Button type="submit" theme="primary" className="w-100" disabled={enviando || !usuario || !password}
                    label={enviando ? 'Ingresando…' : 'Ingresar'} />
            </form>
        </AuthLayout>
    );
}
