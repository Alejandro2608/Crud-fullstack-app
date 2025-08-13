import React from 'react';
import { Task } from '../types';


interface TaskListProps {
  tasks: Task[];
  onDelete: (id: number) => void;
  onToggleComplete: (id: number) => void;
  onEdit: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onDelete, onToggleComplete, onEdit }) => {
  if (tasks.length === 0) {
    return <div>No hay tareas.</div>;
  }

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id} style={{ marginBottom: 16 }}>
          <strong>{task.title}</strong> <br />
          <span>{task.description}</span> <br />
          <span>Estado: {task.completed ? 'Completada' : 'Pendiente'}</span> <br />
          <button onClick={() => onToggleComplete(task.id)}>
            {task.completed ? 'Desmarcar' : 'Marcar como completada'}
          </button>
          <button onClick={() => onEdit(task)}>Editar</button>
          <button onClick={() => onDelete(task.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;