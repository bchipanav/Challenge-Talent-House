# Frontend - Matrix Operations

Frontend desarrollado con React + TypeScript + Vite para consumir las APIs de rotación de matrices y estadísticas.

## Características

- 🔐 **Autenticación JWT**: Sistema de login seguro con tokens JWT
- 🔄 **Rotación de Matrices**: Interfaz para rotar matrices 90° en sentido horario
- 📊 **Estadísticas Completas**: Muestra estadísticas básicas y adicionales en una sola vista
  - Estadísticas básicas: filas, columnas, suma, promedio
  - Estadísticas adicionales: valor máximo, mínimo, promedio total, suma total
- 🎨 **UI Moderna**: Interfaz intuitiva y responsive
- ⚡ **Rápido**: Construido con Vite para desarrollo rápido

## Requisitos

- Node.js >= 22.0.0
- pnpm >= 8.0.0

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## Configuración

Puedes configurar las URLs de las APIs mediante variables de entorno. Crea un archivo `.env`:

```env
VITE_API_GO_URL=http://localhost:3001
VITE_API_EXPRESS_URL=http://localhost:3000
```

Por defecto, las URLs son:
- API Go: `http://localhost:3001`
- API Express: `http://localhost:3000`

## Autenticación

El frontend utiliza autenticación JWT para proteger las operaciones. Al acceder a la aplicación:

1. Se mostrará la pantalla de login
2. Ingresa las credenciales:
   - **Usuario**: `admin`
   - **Contraseña**: `admin123`
3. Una vez autenticado, tendrás acceso a todas las funcionalidades
4. El token JWT se guarda automáticamente en una cookie httpOnly (más seguro)
5. Puedes cerrar sesión usando el botón en el header

## Uso

### Operaciones con Matrices

1. **Ingresa una matriz** en formato JSON o con valores separados por espacios
2. Haz clic en **"Ejecutar"**
3. Verás todos los resultados en una sola vista:
   - **Matriz Original**: La matriz que ingresaste
   - **Matriz Rotada**: La matriz rotada 90° en sentido horario
- **Estadísticas Adicionales**: 
     - Valor máximo encontrado
     - Valor mínimo encontrado
     - Promedio de todos los valores
     - Suma total de todos los valores
     - Verificación de matrices diagonales

**Ejemplo de entrada:**
```
1 2 3
4 5 6
```

O en formato JSON:
```json
[[1, 2, 3], [4, 5, 6]]
```

**Formato de entrada soportado:**
- Formato JSON: `[[1, 2, 3], [4, 5, 6]]`
- Valores separados por espacios: Cada fila en una línea, valores separados por espacios
```
1 2 3
4 5 6
7 8 9
```

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Login.tsx        # Componente de login
│   │   ├── Login.css
│   │   ├── Results.tsx      # Componente principal de operaciones
│   │   └── Results.css
│   ├── services/            # Servicios API
│   │   ├── api.ts         # Cliente API con interceptores JWT
│   │   └── auth.ts         # Servicio de autenticación
│   ├── App.tsx              # Componente principal con manejo de auth
│   ├── App.css
│   ├── main.tsx             # Punto de entrada
│   ├── index.css            # Estilos globales
│   └── vite-env.d.ts        # Tipos de Vite
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Tecnologías

- **React 18**: Biblioteca de UI
- **TypeScript**: Tipado estático
- **Vite**: Build tool y dev server
- **Axios**: Cliente HTTP con interceptores para JWT
- **JWT**: Autenticación con tokens JSON Web Token

## Seguridad

- Todas las peticiones a las APIs están protegidas con JWT
- El token se almacena en cookies httpOnly (no accesible desde JavaScript, más seguro)
- Las cookies se envían automáticamente con cada petición gracias a `withCredentials: true`
- Si el token expira o es inválido, se redirige automáticamente al login
- El token se almacena en cookies httpOnly (más seguro que localStorage)

## Flujo de la Aplicación

1. Usuario accede a la aplicación → Pantalla de login
2. Usuario ingresa credenciales → Autenticación con API Go (`POST /auth/login`)
3. Token JWT se guarda en cookie httpOnly → Usuario autenticado
4. Usuario ingresa matriz → Se envía a API Go (`POST /matrices/rotate` con JWT)
5. API Go rota matriz → Internamente llama a API Express (`POST /api/matrices/statistics` con JWT)
6. API Express calcula estadísticas → Devuelve resultados a API Go
7. API Go devuelve todo al frontend → Matriz original, rotada y estadísticas
8. Frontend muestra todos los resultados → Matriz original, rotada y estadísticas

## Notas

- **Requisitos previos**: Asegúrate de que ambas APIs estén corriendo antes de usar el frontend
  - API Go en `http://localhost:3001` (API principal, consumida por el frontend)
  - API Express en `http://localhost:3000` (API de estadísticas, consumida internamente por API Go)
- **Comunicación**: El frontend **solo** se comunica con la API Go. La API Go se comunica internamente con la API Express.
- **CORS**: El frontend usa un proxy en desarrollo para evitar problemas de CORS
- **Validación**: Las matrices deben ser rectangulares (todas las filas con la misma longitud)
- **Token**: El token JWT expira en 24 horas por defecto
- **Logout**: Cierra sesión para eliminar el token de las cookies

## Desarrollo

### Instalación de dependencias

```bash
npm install
```

### Modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Compilación para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

### Variables de entorno

Puedes crear un archivo `.env` para configurar las URLs de las APIs:

```env
VITE_API_GO_URL=http://localhost:3001
VITE_API_EXPRESS_URL=http://localhost:3000
```

