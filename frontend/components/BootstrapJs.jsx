'use client';

import { useEffect } from 'react';

// Bootstrap activa los menús desplegables y las ventanas modales.
export default function BootstrapJs() {
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js');
    }, []);

    return null;
}
