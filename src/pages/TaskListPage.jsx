import TaskList from '../components/TaskList/TaskList';

function TaskListPage({ tasks, loading, error, toggleTask, deleteTask }) {
  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1
          style={{
            margin: 0,
            fontSize: '34px',
            fontWeight: '700',
            color: '#111827',
            letterSpacing: '-0.6px'
          }}
        >
          My Day
        </h1>

      </div>

      <div
        style={{
          backgroundColor: '#f9fbff',
          border: '1px solid #e5e7eb',
          borderRadius: '16px',
          padding: '18px'
        }}
      >
        {loading ? (
          <p style={{ margin: 0 }}>Loading tasks...</p>
        ) : error ? (
          <p style={{ margin: 0, color: '#b91c1c' }}>{error}</p>
                ) : tasks.length === 0 ? (
          <div>
            <p style={{ margin: '0 0 6px 0', color: '#111827', fontWeight: '600' }}>
              You're all caught up
            </p>
            <p style={{ margin: 0, color: '#6b7280' }}>
              Add a new task to keep your day organized.
            </p>
          </div>
        ) : (
        <TaskList
            tasks={tasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default TaskListPage;