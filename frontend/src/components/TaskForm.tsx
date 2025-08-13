import React, { useState, useEffect, FormEvent } from 'react';

interface TaskFormProps {
  onAdd: (title: string, description: string) => void;
  loading?: boolean;
  initialTitle?: string; 
  initialDescription?: string; 
  editMode?: boolean; 
  onCancel?: () => void; 
}

const TaskForm: React.FC<TaskFormProps> = ({
  onAdd,
  loading = false,
  initialTitle = '',
  initialDescription = '',
  editMode = false,
  onCancel,
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [error, setError] = useState<string | null>(null);

  // Actualiza los campos si cambian las props
  useEffect(() => {
    setTitle(initialTitle);
    setDescription(initialDescription);
  }, [initialTitle, initialDescription]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('El título es obligatorio');
      return;
    }
    onAdd(title, description);
    if (!editMode) {
      setTitle('');
      setDescription('');
    }
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
      <div>
        <label>
          Título*:
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            disabled={loading}
          />
        </label>
      </div>
      <div>
        <label>
          Descripción:
          <input
            type="text"
            value={description}
            onChange={e => setDescription(e.target.value)}
            disabled={loading}
          />
        </label>
      </div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit" disabled={loading}>
        {editMode ? 'Actualizar tarea' : 'Agregar tarea'}
      </button>
      {editMode && onCancel && (
        <button type="button" onClick={onCancel} disabled={loading} style={{ marginLeft: 8 }}>
          Cancelar
        </button>
      )}
    </form>
  );
};

export default TaskForm;