# Frontend: Control de Proveedores

Panel de administración hecho con Next.js y [AdminLTE React](https://github.com/ColorlibHQ/adminlte-react)
(`@adminlte/react`, licencia MIT, © Colorlib). Se conecta a la API del backend con Axios.

## Puesta en marcha

Requiere Node.js 20.9 o superior y el backend en marcha.

1. En `backend/.env`, permitir el origen del frontend y reiniciar el backend:

   ```env
   CORS_ORIGIN=http://localhost:5173
   ```

2. En `frontend/`:

   ```bash
   npm install
   cp .env.example .env.local   # solo si la API no está en http://localhost:3000/api
   npm run dev
   ```

3. Abrir <http://localhost:5173> e iniciar sesión con el usuario creado con `npm run seed:admin`.

Para producción: `npm run build` y `npm start`.

## Pantallas

| Ruta | Descripción | Acceso |
|---|---|---|
| `/login` | Inicio de sesión | Público |
| `/` | Totales de proveedores | admin y operador |
| `/proveedores` | Lista con búsqueda, filtro por estado y paginación | admin y operador |
| `/proveedores/nuevo` | Registrar proveedor | admin y operador |
| `/proveedores/:id` | Detalle | admin y operador |
| `/proveedores/:id/editar` | Editar | admin y operador |
| Dar de baja y reactivar | Botones de la lista | solo admin |

## Notas

- La sesión se guarda en `sessionStorage`: se cierra al cerrar la pestaña o el navegador, y el token dura 8 horas.
- Si la API responde 401, el panel vuelve solo al inicio de sesión.
- La plantilla trae un pie de página y un menú de usuario con contenido de ejemplo; `app/globals.css` los oculta.
- Estructura: `app/` (páginas), `components/`, `context/`, `services/` (llamadas a la API) y `lib/`.
