import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { Task } from '../types';

const Home: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get('/api/tasks');
      setTasks(res.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (title: string, description: string) => {
    setLoading(true);
    setError(null);
    try {
      await axios.post('/api/tasks', { title, description });
      await fetchTasks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateTask = async (title: string, description: string) => {
    if (!taskToEdit) return;
    setLoading(true);
    setError(null);
    try {
      await axios.put(`/api/tasks/${taskToEdit.id}`, { ...taskToEdit, title, description });
      setTaskToEdit(null);
      await fetchTasks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await axios.delete(`/api/tasks/${id}`);
      await fetchTasks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    setLoading(true);
    setError(null);
    try {
      await axios.put(`/api/tasks/${id}`, { ...task, completed: !task.completed });
      await fetchTasks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditTask = (task: Task) => {
    setTaskToEdit(task);
  };

  const handleCancelEdit = () => {
    setTaskToEdit(null);
  };

  return (
    <div>
      <h1>Listado de Tareas</h1>
      {taskToEdit ? (
        <TaskForm
          onAdd={handleUpdateTask}
          loading={loading}
          initialTitle={taskToEdit.title}
          initialDescription={taskToEdit.description}
          editMode
          onCancel={handleCancelEdit}
        />
      ) : (
        <TaskForm onAdd={handleAddTask} loading={loading} />
      )}
      {loading && <div>Cargando...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <TaskList
        tasks={tasks}
        onDelete={handleDeleteTask}
        onToggleComplete={handleToggleComplete}
        onEdit={handleEditTask}
      />
    </div>
  );
};

export default Home;