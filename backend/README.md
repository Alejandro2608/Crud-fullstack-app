# CRUD Fullstack App - Backend

Este proyecto es el backend de una aplicación CRUD desarrollada con Node.js, Express y TypeScript.

## Tecnologías

- Node.js
- Express
- TypeScript
- body-parser
- cors

## Instalación

1. Instala las dependencias:
   ```
   npm install
   ```

2. Inicia el servidor de desarrollo:
   ```
   npx ts-node src/app.ts
   ```
   o si tienes el script configurado:
   ```
   npm run dev
   ```

3. El backend estará disponible en [http://localhost:5000](http://localhost:5000).

## Rutas principales

- `GET /api/tasks`: Obtener todas las tareas.
- `POST /api/tasks`: Crear una nueva tarea.
- `PUT /api/tasks/:id`: Actualizar una tarea.
- `DELETE /api/tasks/:id`: Eliminar una tarea.

## Notas

- El backend debe estar corriendo en el puerto 5000 para que el frontend pueda comunicarse correctamente.
- Los datos se almacenan en memoria (no hay base de datos).
- Revisa la terminal del backend para ver logs y posibles errores al procesar las peticiones.

## Recomendaciones

- Corre el backend y el frontend en terminales separadas.
- Si ves errores 500, revisa la terminal del backend para identificar el problema.