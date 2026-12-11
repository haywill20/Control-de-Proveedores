'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button, Input, Textarea } from '@adminlte/react';

const VACIO = {
    nombres: '',
    apellidos: '',
    cedula: '',
    telefono: '',
    telefonoSecundario: '',
    comunidad: '',
    direccion: '',
    observaciones: '',
};

function aTexto(proveedor) {
    return Object.fromEntries(Object.keys(VACIO).map((campo) => [campo, proveedor?.[campo] ?? '']));
}

export default function ProveedorForm({ inicial, onGuardar, enviando, errores = {}, textoBoton, cancelarHref }) {
    const [datos, setDatos] = useState(() => aTexto(inicial));
    const [erroresLocales, setErroresLocales] = useState({});

    const error = (campo) => erroresLocales[campo] ?? errores[campo];
    const cambiar = (evento) => setDatos((actual) => ({ ...actual, [evento.target.name]: evento.target.value }));

    function enviar(evento) {
        evento.preventDefault();

        const faltantes = {};
        if (!datos.nombres.trim()) faltantes.nombres = 'Es obligatorio';
        if (!datos.apellidos.trim()) faltantes.apellidos = 'Es obligatorio';

        setErroresLocales(faltantes);
        if (Object.keys(faltantes).length > 0) return;

        onGuardar(datos);
    }

    const campo = (nombre, etiqueta, extra = {}) => (
        <Input name={nombre} label={etiqueta} value={datos[nombre]} onChange={cambiar} error={error(nombre)} {...extra} />
    );

    return (
        <form onSubmit={enviar} noValidate>
            <div className="row">
                <div className="col-md-6">{campo('nombres', 'Nombres *', { maxLength: 100, autoFocus: true })}</div>
                <div className="col-md-6">{campo('apellidos', 'Apellidos *', { maxLength: 100 })}</div>
            </div>
            <div className="row">
                <div className="col-md-4">
                    {campo('cedula', 'Cédula', { maxLength: 20, placeholder: '001-010190-0001A' })}
                </div>
                <div className="col-md-4">{campo('telefono', 'Teléfono', { maxLength: 20, inputMode: 'tel' })}</div>
                <div className="col-md-4">
                    {campo('telefonoSecundario', 'Teléfono secundario', { maxLength: 20, inputMode: 'tel' })}
                </div>
            </div>
            {campo('comunidad', 'Comunidad', { maxLength: 100 })}
            <Textarea name="direccion" label="Dirección" rows={2} maxLength={500}
                value={datos.direccion} onChange={cambiar} error={error('direccion')} />
            <Textarea name="observaciones" label="Observaciones" rows={3} maxLength={1000}
                value={datos.observaciones} onChange={cambiar} error={error('observaciones')} />

            <div className="d-flex gap-2">
                <Button type="submit" theme="primary" icon="bi-check-lg" label={enviando ? 'Guardando…' : textoBoton}
                    disabled={enviando} />
                <Link href={cancelarHref} className="btn btn-outline-secondary">Cancelar</Link>
            </div>
        </form>
    );
}
