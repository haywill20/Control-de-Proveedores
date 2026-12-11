import { Badge } from '@adminlte/react';

export default function EstadoBadge({ estado }) {
    return <Badge theme={estado === 'activo' ? 'success' : 'secondary'} pill>{estado === 'activo' ? 'Activo' : 'Inactivo'}</Badge>;
}
