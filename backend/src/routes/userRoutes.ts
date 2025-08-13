import { Router, Request, Response } from 'express';

interface User {
    id: number;
    name: string;
    email: string;
}

let users: User[] = [];
let currentId = 1;

interface Item {
    id: number;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}

let items: Item[] = [];
let currentItemId = 1;

const router = Router();

// --- User routes ---
router.get('/users', (req: Request, res: Response) => {
    res.json(users);
});

router.post('/users', (req: Request, res: Response) => {
    try {
        const { name, email } = req.body;
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }
        const newUser: User = { id: currentId++, name, email };
        users.push(newUser);
        res.status(201).json(newUser);
    } catch (error) {
        console.error('Error en POST /users:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.put('/users/:id', (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const { name, email } = req.body;
        const user = users.find(u => u.id === id);
        if (user) {
            user.name = name ?? user.name;
            user.email = email ?? user.email;
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error en PUT /users/:id:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.delete('/users/:id', (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users.splice(index, 1);
            res.json({ message: 'User deleted' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Error en DELETE /users/:id:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// --- Task (item) routes ---
router.get('/tasks', (req: Request, res: Response) => {
    try {
        res.json(items);
    } catch (error) {
        console.error('Error en GET /tasks:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.post('/tasks', (req: Request, res: Response) => {
    try {
        console.log('Body recibido:', req.body); // <-- Log para depuración
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }
        const newItem: Item = {
            id: currentItemId++,
            title,
            description: description ?? '',
            completed: false,
            createdAt: new Date(),
        };
        items.push(newItem);
        res.status(201).json(newItem);
    } catch (error) {
        console.error('Error en POST /tasks:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.put('/tasks/:id', (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const { title, description, completed } = req.body;
        const item = items.find(i => i.id === id);
        if (item) {
            item.title = title ?? item.title;
            item.description = description ?? item.description;
            item.completed = completed ?? item.completed;
            res.json(item);
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        console.error('Error en PUT /tasks/:id:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

router.delete('/tasks/:id', (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        const index = items.findIndex(i => i.id === id);
        if (index !== -1) {
            items.splice(index, 1);
            res.json({ message: 'Task deleted' });
        } else {
            res.status(404).json({ message: 'Task not found' });
        }
    } catch (error) {
        console.error('Error en DELETE /tasks/:id:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

export function setUserRoutes(app: import('express').Express) {
    app.use('/api', router);
}