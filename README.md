# Academia React

Aplicacion realizada con React + Vite para una actividad practica sobre navegacion con React Router, estado global con Zustand y uso de React Bootstrap.

## Tecnologias

- React
- Vite
- React Router DOM
- Zustand
- React Bootstrap
- Bootstrap

## Funcionalidades implementadas

- Rutas para `Inicio`, `Cursos` y `Mis inscripciones`.
- Navegacion con React Router y links activos en la barra superior.
- Store global con Zustand para manejar inscripciones.
- Persistencia de inscripciones con `persist` en `localStorage`.
- Agregar cursos a la lista de inscripciones.
- Quitar un curso individual.
- Vaciar la lista completa.
- Mostrar cantidad de cursos seleccionados en la barra de navegacion.
- Calcular y mostrar el total a pagar.

## Mejoras agregadas

- Separacion de la app en `components`, `pages` y `store`.
- Buscador de cursos por nombre o descripcion.
- Filtros por categoria y nivel.
- Bloqueo de inscripciones duplicadas.
- Interfaz reorganizada con tarjetas y resumen de seleccion.

## Estructura principal

```text
src/
|-- components/
|   |-- BarraNavegacion.jsx
|   |-- FiltrosCursos.jsx
|   |-- ResumenInscripciones.jsx
|   `-- TarjetaCurso.jsx
|-- pages/
|   |-- PaginaCursos.jsx
|   |-- PaginaInicio.jsx
|   `-- PaginaInscripciones.jsx
|-- store/
|   `-- inscriptionsStore.js
|-- App.jsx
`-- main.jsx
```

## Scripts

- `npm run dev`: inicia el entorno de desarrollo.
- `npm run build`: genera la version de produccion.
- `npm run lint`: ejecuta ESLint.
- `npm run preview`: previsualiza el build.

## Como probar

1. Instalar dependencias:

```bash
npm install
```

2. Levantar el entorno local:

```bash
npm run dev
```

3. Abrir la URL que muestra Vite en la terminal.

## Criterios cubiertos de la consigna

- Uso de React Router para la navegacion.
- Uso de Zustand para el estado global.
- Uso de React Bootstrap para la interfaz.
- Organizacion en componentes, paginas y store.
- Mejoras opcionales incorporadas para enriquecer la entrega.
