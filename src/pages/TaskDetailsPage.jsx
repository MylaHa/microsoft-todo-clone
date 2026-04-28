import { useParams, Link } from 'react-router-dom';

function TaskDetailsPage({ tasks, toggleTask }) {
  const { id } = useParams();

  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return <h1>Task not found</h1>;
  }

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
        Task Details
      </p>

      <h1
        style={{
          marginTop: 0,
          marginBottom: '14px',
          fontSize: '30px',
          color: '#111827',
          textDecoration: task.completed ? 'line-through' : 'none',
          opacity: task.completed ? 0.75 : 1
        }}
      >
        {task.title}
      </h1>

      <div
        style={{
          backgroundColor: '#f9fbff',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '18px'
        }}
      >
        <p
          style={{
            margin: 0,
            color: '#4b5563',
            lineHeight: '1.6'
          }}
        >
          {task.description}
        </p>
      </div>

      <p
        style={{
          marginTop: 0,
          marginBottom: '22px',
          fontWeight: '700',
          color: task.completed ? '#15803d' : '#b45309'
        }}
      >
        {task.completed ? 'Completed' : 'In Progress'}
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={() => toggleTask(task.id)}
          style={{
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '10px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          {task.completed ? 'Mark as In Progress' : 'Mark as Completed'}
        </button>

        <Link to={`/tasks/edit/${task.id}`}>
          <button
            style={{
              backgroundColor: '#f3f4f6',
              color: '#111827',
              border: 'none',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Edit Task
          </button>
        </Link>
      </div>
    </div>
  );
}

export default TaskDetailsPage;