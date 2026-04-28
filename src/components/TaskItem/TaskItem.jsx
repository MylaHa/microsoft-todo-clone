import { Link } from 'react-router-dom';

function TaskItem({ task, toggleTask, deleteTask }) {
  const actionButtonStyle = {
    border: 'none',
    borderRadius: '8px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13px'
  };

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        padding: '16px 18px',
        marginBottom: '12px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        border: '1px solid #eef2f7'
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '16px'
        }}
      >
        <div style={{ flex: 1 }}>
          <Link
            to={`/tasks/${task.id}`}
            style={{
              textDecoration: 'none',
              color: '#111827'
            }}
          >
            <h3
              style={{
                margin: '0 0 6px 0',
                fontSize: '18px',
                textDecoration: task.completed ? 'line-through' : 'none',
                opacity: task.completed ? 0.7 : 1
              }}
            >
              {task.title}
            </h3>
          </Link>

          <p
            style={{
              margin: '0 0 10px 0',
              color: '#6b7280',
              fontSize: '14px'
            }}
          >
            {task.description}
          </p>

          <p
            style={{
              margin: 0,
              fontSize: '13px',
              fontWeight: '600',
              color: task.completed ? '#15803d' : '#b45309'
            }}
          >
            {task.completed ? 'Completed' : 'In Progress'}
          </p>
        </div>

        <button
          onClick={() => toggleTask(task.id)}
          style={{
            ...actionButtonStyle,
            backgroundColor: task.completed ? '#dcfce7' : '#e0ecff',
            color: '#111827',
            borderRadius: '999px'
          }}
        >
          {task.completed ? 'Undo' : 'Done'}
        </button>
      </div>

      <div
        style={{
          marginTop: '14px',
          display: 'flex',
          gap: '8px'
        }}
      >
        <Link to={`/tasks/edit/${task.id}`}>
          <button
            style={{
              ...actionButtonStyle,
              backgroundColor: '#f3f4f6',
              color: '#111827'
            }}
          >
            Edit
          </button>
        </Link>

        <button
          onClick={() => deleteTask(task.id)}
          style={{
            ...actionButtonStyle,
            backgroundColor: '#fee2e2',
            color: '#991b1b'
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;