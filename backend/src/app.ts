import express from 'express';
import bodyParser from 'body-parser';
import { setUserRoutes } from './routes/userRoutes';

import cors from 'cors';


const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

setUserRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});