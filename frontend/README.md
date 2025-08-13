# CRUD Fullstack App - Frontend

Este proyecto es el frontend de una aplicación CRUD desarrollada con React y Vite.

## Tecnologías

- React
- Vite
- Axios
- React Router DOM
- TypeScript

## Instalación

1. Instala las dependencias:
   ```
   npm install
   ```

2. Inicia el servidor de desarrollo:
   ```
   npm run dev
   ```

3. Accede a la aplicación en [http://localhost:3000](http://localhost:3000).

## Comunicación con el Backend

Las peticiones a `/api` se redirigen al backend (Express) usando el proxy configurado en `vite.config.ts`.  
Asegúrate de que el backend esté corriendo en el puerto 5000 antes de iniciar el frontend.

## Estructura principal

- `src/pages/Home.tsx`: Página principal con el listado y gestión de tareas.
- `src/components/TaskForm.tsx`: Formulario para agregar/editar tareas.
- `src/components/TaskList.tsx`: Listado de tareas.

## Notas

- Para agregar, editar o eliminar tareas, asegúrate de que el backend esté activo.
- Si tienes problemas de conexión, revisa que ambos servidores (frontend y backend) estén corriendo en terminales separadas.