# CRUD Fullstack App

Aplicación fullstack CRUD desarrollada con React (frontend) y Node.js + Express + TypeScript (backend).

## Estructura del proyecto

```
crud-fullstack-app/
│
├── backend/   # Backend con Node.js, Express y TypeScript
│   └── README.md
│
├── frontend/  # Frontend con React y Vite
│   └── README.md
│
└── README.md  # Este archivo
```

## Requisitos previos

- Node.js instalado en tu sistema

## Instalación y ejecución

1. **Instala dependencias en ambas carpetas:**
   ```
   cd backend
   npm install

   cd ../frontend
   npm install
   ```

2. Inicia el backend:
   ```
   cd ../backend
   npx ts-node src/app.ts
   ```
   o
   ```
   npm run dev
   ```

3. Inicia el frontend:
   ```
   cd ../frontend
   npm run dev
   ```

4. Accede a la aplicación:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend: [http://localhost:5000](http://localhost:5000)

## Notas importantes

- El backend debe estar corriendo en el puerto 5000 para que el frontend pueda comunicarse correctamente.
- Corre el backend y el frontend en terminales separadas.
- Los datos se almacenan en memoria (no hay base de datos).
- Consulta los README específicos en las carpetas `backend` y `frontend` para más detalles.

## Autor

- [Mario Alejandro Ortega Alzate]
