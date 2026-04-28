import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  const navItems = [
    { label: 'My Day', path: '/' },
    { label: 'Add Task', path: '/tasks/new' }
  ];

  return (
    <nav>
      <h2
        style={{
          marginTop: 0,
          marginBottom: '28px',
          fontSize: '24px',
          fontWeight: '700',
          color: '#2563eb',
          letterSpacing: '-0.5px'
        }}
      >
        Microsoft To Do
      </h2>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: 'none',
                color: isActive ? '#111827' : '#4b5563',
                backgroundColor: isActive ? '#e8f0fe' : 'transparent',
                padding: '12px 14px',
                borderRadius: '10px',
                fontWeight: isActive ? '600' : '500',
                transition: '0.2s ease'
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div
        style={{
          marginTop: '32px',
          paddingTop: '20px',
          borderTop: '1px solid #e5e7eb'
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '13px',
            color: '#9ca3af'
          }}
        >
          Keep your day organized.
        </p>
      </div>
    </nav>
  );
}

export default Navigation;