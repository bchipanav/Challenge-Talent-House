# API Express - Matrix Statistics

API desarrollada con Express.js, Node.js y TypeScript para procesar matrices y calcular estadísticas.

## Descripción

Esta API proporciona un endpoint principal para calcular estadísticas sobre matrices:

**`POST /api/matrices/statistics`**: Recibe matrices y calcula estadísticas adicionales:
   - Valor máximo
   - Valor mínimo
   - Promedio
   - Suma total
   - Verificación de matrices diagonales

## Requisitos

- Node.js >= 22.0.0
- pnpm >= 8.0.0

## Instalación

1. Instalar dependencias:

```bash
npm install
```

## Desarrollo

Para ejecutar en modo desarrollo (con recarga automática):

```bash
npm run dev
```

## Producción

1. Compilar TypeScript:

```bash
npm run build
```

2. Ejecutar la aplicación:

```bash
npm start
```

## Configuración

La aplicación utiliza variables de entorno. Puedes crear un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
NODE_ENV=development
```

Por defecto, la API corre en el puerto **3000**.

## Endpoints

### 1. Health Check

```
GET /api/health
```

Responde con el estado de la API.

**Respuesta:**
```json
{
  "status": "ok",
  "service": "api-express",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Matrix Statistics

```
POST /api/matrices/statistics
```

Recibe matrices y calcula estadísticas adicionales. Este endpoint es llamado internamente por la API Go después de rotar una matriz.

**Flujo:**
1. La API Go rota la matriz
2. La API Go envía la(s) matriz(ces) rotada(s) a este endpoint
3. Este endpoint calcula estadísticas y las devuelve a la API Go
4. La API Go incluye las estadísticas en su respuesta final al cliente

**Estadísticas calculadas:**
- **Valor máximo**: El valor máximo encontrado en todas las matrices
- **Valor mínimo**: El valor mínimo encontrado en todas las matrices
- **Promedio**: El promedio de todos los valores de las matrices
- **Suma total**: La suma total de todos los valores de las matrices
- **Matriz diagonal**: Verifica si alguna matriz es diagonal

**Nota:** Este endpoint requiere autenticación JWT. El token debe enviarse en el header `Authorization: Bearer <token>` o en una cookie `auth_token`.

**Request Body:**
```json
{
  "matrices": [
    [
      [1, 0, 0],
      [0, 2, 0],
      [0, 0, 3]
    ],
    [
      [4, 5],
      [6, 7]
    ],
    [
      [10, 0],
      [0, 20]
    ]
  ]
}
```

**Response:**
```json
{
  "maximum": 20,
  "minimum": 0,
  "average": 6.125,
  "totalSum": 49,
  "diagonalMatrices": [
    {
      "index": 0,
      "isDiagonal": true,
      "matrix": [[1, 0, 0], [0, 2, 0], [0, 0, 3]]
    },
    {
      "index": 1,
      "isDiagonal": false,
      "matrix": [[4, 5], [6, 7]]
    },
    {
      "index": 2,
      "isDiagonal": true,
      "matrix": [[10, 0], [0, 20]]
    }
  ],
  "hasAnyDiagonal": true
}
```

## Estructura del Proyecto

```
api-express/
├── src/
│   ├── controllers/      # Controladores de endpoints
│   │   ├── statisticsController.ts
│   │   └── authController.ts
│   ├── services/         # Lógica de negocio
│   │   ├── statistics.ts
│   │   └── matrix.ts
│   ├── middleware/       # Middleware (autenticación JWT)
│   │   └── auth.ts
│   ├── routes/           # Definición de rutas
│   │   └── index.ts
│   ├── types/            # Definiciones de tipos TypeScript
│   │   └── index.ts
│   ├── utils/            # Utilidades
│   │   └── passwordHash.ts
│   └── index.ts          # Punto de entrada
├── dist/                 # Código compilado (generado)
├── package.json
├── tsconfig.json
└── README.md
```

## Integración con API Go

### Flujo de comunicación:

1. **Cliente → API Go**: El cliente envía una matriz original a la API Go (`POST /matrices/rotate`)
2. **API Go**: Rota la matriz 90 grados en sentido horario
3. **API Go → API Express**: La API Go envía la matriz rotada a `/api/matrices/statistics` (con JWT)
4. **API Express**: Calcula estadísticas sobre la matriz rotada
5. **API Express → API Go**: Devuelve las estadísticas a la API Go
6. **API Go → Cliente**: La API Go incluye las estadísticas en su respuesta final

### Configuración:

Asegúrate de que:

1. La API Express esté corriendo en el puerto 3000 (o el puerto configurado)
2. La variable de entorno `NODE_API_URL` en la API Go apunte a `http://localhost:3000/api` (o `http://api-express:3000/api` en Docker)
3. Ambas APIs compartan el mismo `JWT_SECRET` para la autenticación

### Respuesta de la API Go:

Cuando la integración funciona correctamente, la API Go devuelve:

```json
{
  "original": [[1, 2, 3], [4, 5, 6]],
  "rotated": [[4, 1], [5, 2], [6, 3]],
  "statistics": {
    "maximum": 6,
    "minimum": 1,
    "average": 3.5,
    "totalSum": 21,
    "diagonalMatrices": [...],
    "hasAnyDiagonal": false
  },
  "sent": true,
  "message": "Matrix rotated and statistics calculated successfully"
}
```

## Ejemplos de Uso

### Ejemplo: Calcular estadísticas de matrices

```bash
# Primero, obtener token de autenticación
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'

# Luego, calcular estadísticas (usando cookie)
curl -X POST http://localhost:3000/api/matrices/statistics \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{
    "matrices": [
      [[1, 0, 0], [0, 2, 0], [0, 0, 3]],
      [[4, 5], [6, 7]]
    ]
  }'
```

O usando el token en el header:

```bash
curl -X POST http://localhost:3000/api/matrices/statistics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu-token-jwt>" \
  -d '{
    "matrices": [
      [[1, 0], [0, 2]],
      [[3, 4], [5, 6]]
    ]
  }'
```

## Notas

- Una matriz es considerada diagonal si todos los elementos fuera de la diagonal principal son cero.
- Las matrices deben ser rectangulares (todas las filas deben tener la misma longitud).
- Los cálculos de estadísticas manejan correctamente matrices vacías y valores numéricos.

