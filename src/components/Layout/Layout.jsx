import { Outlet } from 'react-router-dom';
import Navigation from '../Navigation/Navigation';

function Layout() {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#f5f7fb'
      }}
    >
      <div
        style={{
          width: '220px',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e5e7eb',
          padding: '24px 18px'
        }}
      >
        <Navigation />
      </div>

      <div
        style={{
          flex: 1,
          padding: '40px 32px'
        }}
      >
        <div
          style={{
            maxWidth: '720px'
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;