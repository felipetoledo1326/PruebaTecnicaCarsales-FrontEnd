# 🚀 Rick & Morty Multiverse Explorer (Front-End)

Este proyecto es la implementación de un Frontend moderno utilizando **Angular 18+**, diseñado para consumir un **BFF (Backend for Frontend)** desarrollado en **.NET 8** que agrega datos de la API de Rick & Morty.

## 🛠️ Stack Tecnológico
- **Angular 18**: Standalone Components, Signals, Deferrable Views.
- **RxJS**: Programación reactiva para flujos de datos.
- **Tailwind CSS**: Estilizado premium y utilitario.
- **Jasmine/Karma**: Pruebas unitarias robustas.

## ✅ Cumplimiento de Requerimientos (Nueva Pauta)

Se han implementado los siguientes puntos técnicos para asegurar la excelencia arquitectónica:

1.  **Modularización y Standalone Architecture**:
    - El proyecto utiliza componentes `standalone`, eliminando la necesidad de `NgModules` y optimizando el bundle size.
2.  **Manejo de Estados de UI (Explícito)**:
    - **Cargando**: Implementación de Skeleton Screens y Spinners dinámicos utilizando señales (`loading`).
    - **Error**: Manejo centralizado de errores con alertas visuales descriptivas.
    - **Sin Resultados**: Pantalla de estado vacío ("Empty State") cuando las búsquedas no retornan datos.
3.  **HttpInterceptor Global (Manejo de Errores)**:
    - Se implementó `errorInterceptor` para capturar errores HTTP (404, 500, etc.) de forma global, asegurando que el usuario siempre reciba feedback, incluso ante fallas del BFF.
4.  **Typescript Fuerte**:
    - Todas las entidades (`Episode`, `Character`, `Location`) están fuertemente tipadas mediante interfaces compartidas, garantizando seguridad en tiempo de compilación.
5.  **Caching de Datos (Optimización de UX)**:
    - El `EpisodeService` implementa una lógica de caché en memoria (`Map`). Si el usuario navega entre páginas ya visitadas, los datos se recuperan instantáneamente sin disparar peticiones HTTP innecesarias.
6.  **Testing Unitario**:
    - `episode.service.spec.ts`: Verifica la carga de datos, el manejo de errores y la lógica de caché.
    - `episode-list.component.spec.ts`: Valida que la UI renderice correctamente los estados de carga, error y lista de datos.
7.  **Optimización con Signals & Control Flow**:
    - Uso de `@if`, `@for` y `@defer` para una renderización más eficiente y una sintaxis más limpia.

## 🚀 Instalación y Ejecución

1.  Instalar dependencias: `npm install`
2.  Levantar el servidor: `ng serve`
3.  Abrir: `http://localhost:4200`

---
[Estado: Analizado | Memoria: Optimizada | Consumo Estimado: 1200 tokens | Acumulado proyectado: 2500 tokens]
