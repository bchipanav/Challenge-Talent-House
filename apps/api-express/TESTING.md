# Testing Guide - API Express

Guía para ejecutar las pruebas unitarias y de integración de la API Express.

## Instalación de Dependencias

```bash
npm install
```

## Ejecutar Pruebas

### Ejecutar todas las pruebas

```bash
npm test
```

### Ejecutar pruebas en modo watch (se ejecutan automáticamente al cambiar archivos)

```bash
npm run test:watch
```

### Ejecutar pruebas con cobertura

```bash
npm run test:coverage
```

Esto generará un reporte de cobertura en la carpeta `coverage/`.

## Estructura de Pruebas

### Pruebas Unitarias

- `src/services/__tests__/statistics.test.ts` - Pruebas para el servicio de estadísticas
- `src/services/__tests__/matrix.test.ts` - Pruebas para el servicio de matrices
- `src/controllers/__tests__/processController.test.ts` - Pruebas para el controlador de procesamiento

### Pruebas de Integración

- `src/__tests__/integration/api.test.ts` - Pruebas de integración de endpoints

## Cobertura de Pruebas

Las pruebas cubren:

- ✅ Funciones de cálculo de estadísticas
- ✅ Funciones de verificación de matrices diagonales
- ✅ Controladores de endpoints
- ✅ Autenticación JWT
- ✅ Validación de entrada
- ✅ Manejo de errores

## Notas

- Las pruebas de integración requieren que las dependencias estén instaladas
- Los tokens JWT se generan automáticamente en las pruebas de integración
- Las pruebas no requieren que el servidor esté corriendo

