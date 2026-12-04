# SISTEMA DE GESTIÓN DE PROVEEDORES

**Proyecto:** Sistema de Gestión de Proveedores, Entregas, Deudas y Abonos  
**Versión:** 1.0.0  
**Estado:** En desarrollo  
**Arquitectura:** MVC (Modelo - Vista - Controlador)

---

# 1. DESCRIPCIÓN DEL PROYECTO

Sistema web diseñado para administrar proveedores y llevar un control detallado de las operaciones comerciales y financieras realizadas con cada uno.

El sistema permitirá registrar información personal de proveedores, gestionar los objetos o productos que se les entregan, establecer valores monetarios, controlar las fechas de entrega, registrar abonos y consultar los saldos pendientes.

## Objetivos principales

- Gestionar información personal de proveedores.
- Mantener un historial individual por proveedor.
- Registrar objetos y productos entregados.
- Establecer cantidades y valores monetarios por objeto.
- Controlar las fechas de cada entrega.
- Registrar abonos y pagos parciales.
- Calcular automáticamente las deudas pendientes.
- Consultar estados de cuenta individuales.
- Generar reportes financieros.
- Mantener un historial de las operaciones realizadas.

# 2. TECNOLOGÍAS UTILIZADAS

## Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

## Backend
- Node.js
- cors
- sequelize
- Express.js
- JavaScript
- Arquitectura MVC
- API REST
- JWT para autenticación
- bcrypt para cifrado de contraseñas

## Base de datos
- MySQL

## Control de versiones
- Git
- GitHub

# 3. ARQUITECTURA DEL PROYECTO

El backend utilizará el patrón de arquitectura MVC (Modelo - Vista - Controlador).

React será responsable de la interfaz gráfica y consumirá los servicios del backend mediante una API REST.

## Responsabilidades

| Componente | Responsabilidad |
|---|---|
| Model | Acceso a la base de datos y consultas SQL |
| View | Interfaz gráfica desarrollada con React |
| Controller | Procesamiento de solicitudes y respuestas HTTP |
| Routes | Definición de endpoints de la API |
| Services | Implementación de reglas de negocio |
| Middlewares | Autenticación, autorización y validaciones |
| Config | Configuraciones generales y conexión a MySQL |
| Utils | Funciones auxiliares reutilizables |

## Flujo de comunicación

1. React realiza una solicitud HTTP.
2. Express recibe la solicitud mediante una ruta.
3. El middleware ejecuta las validaciones correspondientes.
4. El controlador procesa la solicitud.
5. El servicio ejecuta las reglas de negocio cuando corresponde.
6. El modelo realiza las operaciones en MySQL.
7. El controlador devuelve una respuesta al frontend.

**Regla fundamental:** Cada componente debe mantener su responsabilidad. No se deben mezclar consultas SQL con componentes React ni colocar reglas de negocio complejas directamente en las rutas.

# 4. ESTRUCTURA DE DIRECTORIOS

## Backend

```text
backend/
│
├── src/
│   ├── config/
│   │   └── database.js
│   │
│   ├── models/
│   │   ├── usuario.model.js
│   │   ├── proveedor.model.js
│   │   ├── producto.model.js
│   │   ├── entrega.model.js
│   │   ├── detalleEntrega.model.js
│   │   ├── abono.model.js
│   │   └── aplicacionAbono.model.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── usuario.controller.js
│   │   ├── proveedor.controller.js
│   │   ├── producto.controller.js
│   │   ├── entrega.controller.js
│   │   ├── abono.controller.js
│   │   └── reporte.controller.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── usuario.routes.js
│   │   ├── proveedor.routes.js
│   │   ├── producto.routes.js
│   │   ├── entrega.routes.js
│   │   ├── abono.routes.js
│   │   └── reporte.routes.js
│   │
│   ├── services/
│   │   ├── deuda.service.js
│   │   ├── entrega.service.js
│   │   └── abono.service.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── permisos.middleware.js
│   │   ├── validation.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── utils/
│   │   └── helpers.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
└── package.json
```

El código de la API se encuentra en `backend/`. Sus carpetas organizan cada responsabilidad:

| Carpeta o archivo | Responsabilidad |
|-----------|---------------------------------------------------------------|
| `config/` | Configuración de la aplicación y conexión a la base de datos. |
| `controllers/` | Recibir solicitudes, coordinar su procesamiento y devolver respuestas HTTP. |
| `middlewares/` | Ejecutar validaciones y lógica común durante el ciclo de una solicitud. |
| `models/` | Representar los datos y gestionar su acceso mediante la capa de persistencia. |
| `routes/` | Asociar los endpoints de la API con sus controladores. |
| `seeds/` | Guardar scripts para cargar datos iniciales o de prueba. |
| `services/` | Implementar y centralizar reglas de negocio. |
| `utils/` | Reunir funciones auxiliares reutilizables. |
| `app.js` | Configurar la aplicación Express y conectar sus componentes. |
| `package.json` | Declarar dependencias y comandos del backend. |

## Frontend

```text
frontend/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── Modal.jsx
│   │   ├── DataTable.jsx
│   │   └── StatCard.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Proveedores.jsx
│   │   ├── ProveedorDetalle.jsx
│   │   ├── Productos.jsx
│   │   ├── Entregas.jsx
│   │   ├── NuevaEntrega.jsx
│   │   ├── Abonos.jsx
│   │   └── Reportes.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── proveedor.service.js
│   │   ├── producto.service.js
│   │   ├── entrega.service.js
│   │   └── abono.service.js
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── hooks/
│   ├── layouts/
│   │   └── MainLayout.jsx
│   │
│   ├── routes/
│   │   └── AppRoutes.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env.example
├── .gitignore
└── package.json
```

# 5. CONVENCIONES DE NOMENCLATURA

Se establece un estándar de nomenclatura obligatorio para mantener consistencia y legibilidad en todo el código fuente.

| Elemento | Convención | Ejemplo |
|---|---|---|
| Variables | camelCase | nombreProveedor |
| Funciones | camelCase | crearProveedor() |
| Componentes React | PascalCase | ProveedorForm.jsx |
| Clases | PascalCase | ProveedorService |
| Constantes globales | UPPER_SNAKE_CASE | API_BASE_URL |
| Archivos backend | nombre.modulo.js | proveedor.model.js |
| Archivos React | PascalCase.jsx | Dashboard.jsx |
| Carpetas | kebab-case | middlewares |
| Tablas SQL | snake_case | detalle_entregas |
| Columnas SQL | snake_case | fecha_entrega |
| Rutas API | kebab-case | /api/proveedores |
| Variables de entorno | UPPER_SNAKE_CASE | DB_PASSWORD |

## 5.1 Variables

Utilizar camelCase para declarar variables.

Correcto:

```javascript
const nombreProveedor = "Juan Pérez";
const totalDeuda = 1500;
const fechaEntrega = new Date();
```

Incorrecto:

```javascript
const NombreProveedor = "Juan Pérez";
const total_deuda = 1500;
const FECHA_ENTREGA = new Date();
```

## 5.2 Funciones

Las funciones deben utilizar camelCase y nombres descriptivos.

Correcto:

```javascript
function crearProveedor() {}

function obtenerProveedores() {}

async function registrarAbono() {}

async function calcularDeudaPendiente() {}
```

Incorrecto:

```javascript
function CrearProveedor() {}

function getData() {}

function x() {}
```

## 5.3 Componentes React

Los componentes deben utilizar PascalCase.

```jsx
function ProveedorDetalle() {
    return (
        <div>
            <h1>Información del proveedor</h1>
        </div>
    );
}

export default ProveedorDetalle;
```

## 5.4 Constantes

Las constantes globales y de configuración utilizarán UPPER_SNAKE_CASE.

```javascript
const API_BASE_URL = "http://localhost:3000/api";
const DEFAULT_CURRENCY = "NIO";
const MAX_LOGIN_ATTEMPTS = 5;
```

No es necesario utilizar mayúsculas en todas las variables declaradas con `const`; esta convención se reserva para constantes de configuración y valores globales.

# 6. CONVENCIONES DE ARCHIVOS

## Backend

Se utilizará el nombre del módulo seguido de su responsabilidad.

```text
proveedor.model.js
proveedor.controller.js
proveedor.routes.js

entrega.model.js
entrega.controller.js
entrega.routes.js

abono.model.js
abono.controller.js
abono.routes.js
```

## Frontend

Los archivos que contengan componentes React utilizarán PascalCase.

```text
Dashboard.jsx
ProveedorForm.jsx
ProveedorTable.jsx
EntregaForm.jsx
AbonoModal.jsx
EstadoCuenta.jsx
```

## Reglas

- No utilizar espacios en nombres de archivos.
- No utilizar caracteres especiales.
- Evitar nombres genéricos.
- Cada archivo debe tener una responsabilidad identificable.
- Los archivos deben respetar las convenciones de su respectiva tecnología.

# 7. CONVENCIONES DE PROGRAMACIÓN

## 7.1 JavaScript

- Utilizar `const` por defecto.
- Utilizar `let` cuando sea necesario reasignar valores.
- Evitar `var`.
- Preferir `async/await` para operaciones asíncronas.
- Utilizar funciones con nombres descriptivos.
- Evitar código duplicado.
- Mantener funciones pequeñas y específicas.
- Evitar variables globales innecesarias.
- Utilizar comparaciones estrictas (`===` y `!==`).
- Utilizar módulos ES cuando la configuración del proyecto lo permita.

## 7.2 React

- Utilizar PascalCase para componentes.
- Utilizar camelCase para variables y funciones.
- Utilizar hooks personalizados con prefijo `use`.
- Separar la lógica de acceso a la API en `services/`.
- Mantener los componentes reutilizables.
- Evitar componentes excesivamente grandes.
- Utilizar React Router para la navegación.
- Mantener el estado de autenticación en su contexto correspondiente.
- Evitar duplicar lógica entre componentes.

## 7.3 Backend MVC

- Los modelos serán responsables del acceso a MySQL.
- Los controladores gestionarán las solicitudes y respuestas.
- Las rutas definirán los endpoints.
- Los servicios contendrán las reglas de negocio.
- Los middlewares gestionarán autenticación, permisos y validaciones.
- Los controladores no deben contener consultas SQL complejas.
- Los modelos no deben enviar respuestas HTTP.
- Las rutas no deben implementar reglas de negocio.

## 7.4 Funciones asíncronas

Utilizar preferentemente:

```javascript
async function obtenerProveedores() {
    try {
        const proveedores = await proveedorModel.obtenerTodos();

        return proveedores;
    } catch (error) {
        throw error;
    }
}
```

# 8. CONVENCIONES PARA BASE DE DATOS

Se utilizará snake_case para las tablas y columnas de MySQL.

Ejemplo:

```sql
CREATE TABLE proveedores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(200) NOT NULL,
    telefono VARCHAR(30),
    cedula VARCHAR(30) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);
```

## Reglas

1. Los nombres de las tablas estarán en plural.
2. Los nombres de las columnas estarán en snake_case.
3. La clave primaria utilizará el nombre `id`.
4. Las claves foráneas utilizarán el formato `tabla_id`.
5. Se utilizarán `created_at` y `updated_at` cuando corresponda.
6. Se utilizará `DECIMAL(12,2)` para valores monetarios.
7. No se utilizará FLOAT ni DOUBLE para almacenar dinero.
8. Se definirán índices para campos de búsqueda frecuente.
9. Se utilizarán claves foráneas para mantener la integridad referencial.
10. Las consultas deberán utilizar parámetros preparados.

# 9. CONVENCIONES DE API REST

Las rutas representarán recursos y utilizarán sustantivos en plural.

| Acción | Método | Endpoint |
|---|---|---|
| Listar proveedores | GET | /api/proveedores |
| Consultar proveedor | GET | /api/proveedores/:id |
| Crear proveedor | POST | /api/proveedores |
| Actualizar proveedor | PUT | /api/proveedores/:id |
| Cambiar estado | PATCH | /api/proveedores/:id/estado |
| Listar entregas | GET | /api/entregas |
| Crear entrega | POST | /api/entregas |
| Registrar abono | POST | /api/abonos |
| Consultar estado de cuenta | GET | /api/proveedores/:id/estado-cuenta |

## Códigos HTTP

- 200: Solicitud exitosa.
- 201: Recurso creado correctamente.
- 204: Operación exitosa sin contenido de respuesta.
- 400: Solicitud incorrecta.
- 401: No autenticado.
- 403: Sin permisos.
- 404: Recurso no encontrado.
- 409: Conflicto de datos.
- 422: Datos no válidos.
- 500: Error interno del servidor.

## Formato de respuesta

Respuesta exitosa:

```json
{
    "success": true,
    "message": "Proveedor registrado correctamente",
    "data": {}
}
```

Respuesta de error:

```json
{
    "success": false,
    "message": "No se pudo registrar el proveedor",
    "errors": []
}
```

# 10. CONVENCIONES DE GIT Y COMMITS

# Git Workflow

El proyecto utiliza un flujo de trabajo colaborativo basado en ramas para mantener el código organizado, facilitar el desarrollo y garantizar la estabilidad del proyecto.

## 1. Estructura de ramas

| Rama | Descripción |
|---|---|
| `main` | Versión estable del proyecto. |
| `develop` | Rama principal de desarrollo. |
| `feature/*` | Nuevas funcionalidades. |
| `fix/*` | Corrección de errores. |
| `refactor/*` | Mejoras y reorganización del código. |

## 2. Flujo de trabajo

Cada desarrollador debe crear una rama a partir de `develop` para trabajar en cada modificación.

**Actualizar develop:**

    git switch develop
    git pull origin develop

**Crear una nueva rama:**

    git switch -c feature/nombre-funcionalidad

**Registrar cambios:**

    git add .
    git commit -m "feat(modulo): descripcion del cambio"

**Subir la rama:**

    git push -u origin feature/nombre-funcionalidad

**Integrar cambios:**

Crear un Pull Request hacia `develop` para revisar e integrar las modificaciones.

Cuando `develop` esté probado y estable, sus cambios se integrarán en `main`.

## 3. Convenciones de commits

Se utiliza el estándar Conventional Commits con descripciones en español.

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad. |
| `fix` | Corrección de errores. |
| `docs` | Documentación. |
| `refactor` | Reestructuración del código. |
| `test` | Pruebas. |
| `chore` | Mantenimiento. |
| `build` | Dependencias y configuración de construcción. |
| `perf` | Mejoras de rendimiento. |

**Formato:**

    tipo(ambito): descripcion del cambio

**Ejemplos:**

    git commit -m "feat(proveedores): agregar modulo de proveedores"
    git commit -m "fix(abonos): corregir registro de abonos"
    git commit -m "docs(readme): actualizar documentacion"
    git commit -m "refactor(backend): reorganizar controladores"

## 4. Reglas del equipo

- No trabajar directamente sobre `main` ni `develop`.
- Crear una rama independiente por cada tarea.
- Todas las ramas de trabajo deben partir de `develop`.
- Mantener commits claros y descriptivos.
- Revisar los cambios antes de integrarlos.
- No subir dependencias, archivos temporales ni información sensible al repositorio.

Se utilizará el estándar Conventional Commits para identificar y clasificar los cambios realizados en el repositorio.

## Formato oficial

```text
tipo(alcance): descripción
```

Ejemplo:

```text
feat(proveedores): agregar registro de proveedores
```

## Tipos de commits

| Tipo | Descripción |
|---|---|
| feat | Nueva funcionalidad |
| fix | Corrección de errores |
| style | Ajustes de estilos o formato sin cambiar la lógica |
| refactor | Reestructuración del código sin cambiar su comportamiento |
| perf | Mejoras de rendimiento |
| docs | Cambios en documentación |
| test | Incorporación o modificación de pruebas |
| build | Cambios en dependencias o herramientas de compilación |
| ci | Cambios en integración continua |
| chore | Mantenimiento general |
| revert | Reversión de cambios anteriores |

## 10.1 Ejemplos de commits

### Nuevas funcionalidades

```bash
git commit -m "feat(proveedores): agregar registro de proveedores"

git commit -m "feat(entregas): permitir múltiples productos"

git commit -m "feat(abonos): implementar registro de pagos"

git commit -m "feat(reportes): agregar estado de cuenta"
```

### Reparación de errores

```bash
git commit -m "fix(proveedores): corregir validación de cédula"

git commit -m "fix(abonos): corregir cálculo de saldo"

git commit -m "fix(auth): corregir expiración del token"
```

### Ajustes visuales

```bash
git commit -m "style(dashboard): ajustar diseño de tarjetas"

git commit -m "style(proveedores): mejorar estilos de tabla"

git commit -m "style(forms): unificar espaciados"
```

### Refactorización

```bash
git commit -m "refactor(proveedores): separar lógica del controlador"

git commit -m "refactor(database): centralizar consultas SQL"
```

### Documentación

```bash
git commit -m "docs(readme): actualizar instrucciones"

git commit -m "docs(api): documentar endpoints"
```

### Pruebas

```bash
git commit -m "test(proveedores): agregar pruebas de creación"

git commit -m "test(abonos): validar pagos parciales"
```

### Mantenimiento

```bash
git commit -m "chore(backend): actualizar dependencias"

git commit -m "build(frontend): actualizar configuración de vite"
```

## 10.2 Reglas obligatorias para los commits

1. Escribir los mensajes en español.
2. Utilizar minúsculas.
3. No utilizar mensajes genéricos como `cambios`, `arreglos` o `actualización`.
4. Describir claramente la modificación realizada.
5. Mantener un commit por cambio lógico.
6. Evitar mezclar funcionalidades independientes.
7. No incluir archivos sensibles.
8. No subir código incompleto o que impida ejecutar el proyecto.
9. Utilizar el alcance correspondiente al módulo afectado.
10. La primera línea debe ser breve y descriptiva.

## 10.3 Commits con descripción extendida

Para cambios complejos se permitirá agregar una descripción adicional.

```bash
git commit -m "fix(abonos): corregir aplicación de pagos" \
-m "Se corrige la distribución de los abonos entre
las entregas pendientes.

Se agregan validaciones para evitar duplicaciones
y pagos superiores al saldo disponible."
```

# 11. CONVENCIONES DE RAMAS

Se utilizará una estrategia de ramas para separar el desarrollo de funcionalidades de las versiones estables.

| Rama | Responsabilidad |
|---|---|
| main | Versión estable del proyecto |
| develop | Integración de funcionalidades |
| feature/ | Desarrollo de nuevas funcionalidades |
| fix/ | Corrección de errores |
| hotfix/ | Reparaciones urgentes en producción |
| refactor/ | Reestructuración del código |
| docs/ | Documentación |

## Ejemplos

```text
main
develop

feature/registro-proveedores
feature/registro-entregas
feature/registro-abonos

fix/calculo-deuda
fix/validacion-cedula

hotfix/error-login

refactor/proveedor-controller

docs/actualizar-readme
```

## Flujo de trabajo

1. Crear una rama desde `develop`.
2. Desarrollar la funcionalidad.
3. Realizar commits siguiendo Conventional Commits.
4. Probar los cambios.
5. Subir la rama al repositorio.
6. Crear un Pull Request hacia `develop`.
7. Verificar que no existan errores.
8. Integrar los cambios.
9. Cuando exista una versión estable, integrar `develop` en `main`.

No se recomienda realizar desarrollo directamente sobre `main`.

# 12. CONVENCIONES DE COMENTARIOS

Los comentarios deben explicar decisiones técnicas, reglas especiales o comportamientos que no sean evidentes.

Ejemplo correcto:

```javascript
// Se utiliza una transacción para garantizar
// que el abono y sus aplicaciones se registren juntos.
async function registrarAbono(datos) {
    // Implementación
}
```

Evitar comentarios innecesarios:

```javascript
// Crear una variable
const nombre = "Juan";
```

## Documentación JSDoc

Las funciones importantes deberán documentarse.

```javascript
/**
 * Registra un nuevo proveedor.
 *
 * @param {Object} datos - Información del proveedor.
 * @returns {Promise<Object>} Proveedor registrado.
 */
async function crearProveedor(datos) {
    // Implementación
}
```

# 13. CONVENCIONES DE SEGURIDAD

Debido a que el sistema manejará información personal y financiera, se deberán respetar las siguientes reglas:

1. Nunca subir archivos `.env` al repositorio.
2. No almacenar contraseñas en texto plano.
3. Utilizar bcrypt para el almacenamiento de contraseñas.
4. Utilizar consultas SQL preparadas.
5. Validar los datos recibidos desde el frontend.
6. Verificar permisos antes de ejecutar operaciones.
7. Registrar el usuario responsable de las operaciones financieras.
8. No confiar en los valores monetarios enviados desde React.
9. Calcular nuevamente los totales en el backend.
10. Utilizar transacciones SQL en operaciones financieras.
11. No permitir modificaciones no autorizadas de entregas y abonos.
12. Mantener respaldos periódicos de la base de datos.
13. No exponer errores internos de MySQL al cliente.
14. Utilizar HTTPS en producción.
15. Evitar registrar contraseñas, tokens y datos personales sensibles en logs.

# 14. CONVENCIONES PARA OPERACIONES FINANCIERAS

Estas reglas son obligatorias para mantener la integridad de la información.

- Cada entrega debe conservar sus detalles y precios históricos.
- Los cambios en el catálogo no deben modificar operaciones anteriores.
- Cada abono debe quedar registrado con fecha, monto y proveedor.
- Los abonos deben poder asociarse a entregas específicas.
- Las entregas y los abonos no deben eliminarse físicamente una vez registrados.
- Las correcciones financieras deben realizarse mediante anulaciones y nuevos registros.
- Las operaciones financieras deben registrar al usuario responsable.
- Los totales deben calcularse en el backend.
- No se deben permitir pagos superiores al saldo disponible, salvo que se implemente expresamente un sistema de saldos a favor.
- Toda operación financiera que involucre varias tablas debe utilizar transacciones SQL.

# 15. CONTROL DE VERSIONES

Se utilizará Semantic Versioning.

Formato:

```text
MAJOR.MINOR.PATCH
```

| Incremento | Uso |
|---|---|
| MAJOR | Cambios incompatibles importantes |
| MINOR | Nuevas funcionalidades compatibles |
| PATCH | Correcciones de errores compatibles |

Ejemplos:

```text
1.0.0 - Primera versión estable.
1.1.0 - Incorporación de nuevas funcionalidades.
1.1.1 - Corrección de errores.
2.0.0 - Actualización mayor con cambios incompatibles.
```

Para crear una versión:

```bash
git tag -a v1.0.0 -m "Primera versión estable"

git push origin v1.0.0
```

# 16. HERRAMIENTAS DE CALIDAD DE CÓDIGO

Se recomienda utilizar las siguientes herramientas:

| Herramienta | Función |
|---|---|
| ESLint | Detectar errores y malas prácticas |
| Prettier | Formatear automáticamente el código |
| Husky | Ejecutar controles antes de commits |
| lint-staged | Revisar archivos modificados |
| Commitlint | Validar mensajes de commits |

Estas herramientas permitirán mantener el estándar de código de forma automatizada.

# 17. CONFIGURACIÓN DEL EDITOR

Se utilizará `.editorconfig` para mantener un formato uniforme.

Configuración recomendada:

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 4
trim_trailing_whitespace = true

[*.jsx]
indent_size = 2

[*.json]
indent_size = 2

[*.css]
indent_size = 2
```

# 18. DOCUMENTACIÓN DEL REPOSITORIO

El repositorio deberá contener los siguientes archivos:

| Archivo | Descripción |
|---|---|
| README.md | Información general del proyecto |
| CONTRIBUTING.md | Normas de contribución y desarrollo |
| CHANGELOG.md | Historial de cambios |
| .gitignore | Archivos excluidos de Git |
| .editorconfig | Configuración del editor |
| .env.example | Variables de entorno de ejemplo |

# 19. REGLAS PARA PULL REQUESTS

Antes de integrar una rama se deberán verificar los siguientes puntos:

- El código cumple las convenciones establecidas.
- No existen errores de ejecución.
- Las funcionalidades han sido probadas.
- No se incluyen archivos sensibles.
- Se respeta la arquitectura MVC.
- Las consultas SQL utilizan parámetros preparados.
- Se mantienen las relaciones de la base de datos.
- Se actualiza la documentación cuando corresponde.
- Los commits tienen mensajes descriptivos.

## Formato recomendado

Título:

```text
feat(proveedores): implementar gestión de proveedores
```

Descripción:

```markdown
## Descripción
Se implementa el módulo de proveedores.

## Cambios realizados
- Registro de proveedores.
- Edición de información.
- Listado de proveedores.
- Validación de cédula.

## Pruebas realizadas
- Registro exitoso.
- Validación de campos obligatorios.
- Prevención de cédulas duplicadas.
```

# 20. REGLAS GENERALES DEL PROYECTO

Todo desarrollo realizado dentro del repositorio deberá cumplir estas reglas:

1. Mantener la arquitectura MVC en el backend.
2. Separar responsabilidades entre modelos, controladores, rutas y servicios.
3. Mantener una estructura organizada y escalable.
4. Respetar las convenciones de nomenclatura.
5. Utilizar Conventional Commits.
6. Crear ramas independientes para funcionalidades y correcciones.
7. Evitar duplicación de código.
8. Priorizar la seguridad y validación de datos.
9. Documentar los cambios importantes.
10. Mantener la integridad de los registros financieros.
11. Probar las funcionalidades antes de integrarlas.
12. No introducir dependencias innecesarias.
13. Mantener actualizado el README y el CHANGELOG.
14. No realizar cambios que contradigan estas convenciones sin actualizar previamente la documentación.

---

# 21. FILOSOFÍA DE DESARROLLO

El proyecto deberá desarrollarse siguiendo estos principios:

- **Legibilidad:** el código debe ser fácil de comprender.
- **Mantenibilidad:** los cambios deben poder realizarse sin afectar funcionalidades independientes.
- **Escalabilidad:** la estructura debe permitir agregar nuevos módulos.
- **Seguridad:** la información personal y financiera debe estar protegida.
- **Consistencia:** todos los módulos deben seguir los mismos estándares.
- **Responsabilidad:** cada componente debe cumplir una función específica.
- **Integridad:** los registros financieros deben conservar su exactitud histórica.

**ESTÁNDAR OFICIAL DEL PROYECTO**

Estas convenciones constituyen la guía de desarrollo del sistema. Cualquier modificación, funcionalidad o corrección deberá respetar los estándares aquí definidos.

**Última actualización:** 01 de diciembre de 2026.
