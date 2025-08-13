import express from 'express';
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log("hola en http://localhost:${port}")
})

