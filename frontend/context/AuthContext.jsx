'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { borrarSesion, guardarSesion, leerSesion } from '@/services/api';
import { iniciarSesion } from '@/services/auth.service';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const router = useRouter();
    const [sesion, setSesion] = useState(null);
    const [cargando, setCargando] = useState(true);

    // La sesión vive en sessionStorage, que solo existe en el navegador.
    useEffect(() => {
        setSesion(leerSesion());
        setCargando(false);
    }, []);

    const login = useCallback(async (usuario, password) => {
        const nuevaSesion = await iniciarSesion(usuario, password);

        guardarSesion(nuevaSesion);
        setSesion(nuevaSesion);
    }, []);

    const logout = useCallback(() => {
        borrarSesion();
        setSesion(null);
        router.replace('/login');
    }, [router]);

    const value = useMemo(() => ({ sesion, cargando, login, logout }), [sesion, cargando, login, logout]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}
