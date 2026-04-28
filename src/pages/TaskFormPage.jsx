import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function TaskFormPage({ addTask, tasks, updateTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode && tasks) {
      const taskToEdit = tasks.find((task) => task.id === Number(id));

      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
      }
    }
  }, [id, tasks, isEditMode]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      return;
    }

    if (isEditMode && updateTask && tasks) {
      const oldTask = tasks.find((task) => task.id === Number(id));

      updateTask({
        id: Number(id),
        title,
        description,
        completed: oldTask ? oldTask.completed : false,
      });
    } else if (addTask) {
      addTask({
        title,
        description,
        completed: false,
      });
    }

    setTitle('');
    setDescription('');
    navigate('/');
  };

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '28px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        border: '1px solid #e5e7eb'
      }}
    >
      <p
        style={{
          marginTop: 0,
          marginBottom: '8px',
          fontSize: '13px',
          fontWeight: '600',
          color: '#2563eb',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}
      >
        {isEditMode ? 'Edit Task' : 'New Task'}
      </p>

      <h1
        style={{
          marginTop: 0,
          marginBottom: '22px',
          fontSize: '30px',
          color: '#111827'
        }}
      >
        {isEditMode ? 'Update your task' : 'Create a new task'}
      </h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '18px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#111827'
            }}
          >
            Title
          </label>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              border: '1px solid #d1d5db',
              boxSizing: 'border-box',
              fontSize: '15px'
            }}
          />
        </div>

        <div style={{ marginBottom: '22px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#111827'
            }}
          >
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description"
            rows="6"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              border: '1px solid #d1d5db',
              boxSizing: 'border-box',
              resize: 'vertical',
              fontSize: '15px',
              lineHeight: '1.5'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="submit"
            style={{
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              padding: '11px 18px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            {isEditMode ? 'Update Task' : 'Add Task'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              backgroundColor: '#f3f4f6',
              color: '#111827',
              border: 'none',
              padding: '11px 18px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskFormPage;