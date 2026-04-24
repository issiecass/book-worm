import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Home',       path: '/home' },
  { label: 'My Books',   path: '/books' },
  { label: 'Quotes',     path: '/quotes' },
  { label: 'Vocabulary', path: '/vocabulary' },
  { label: 'Reviews',    path: '/reviews' },
  { label: 'Community',  path: '/community' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const raw = localStorage.getItem('user_data');
  const ud = raw ? JSON.parse(raw) : { firstName: '', lastName: '' };

  const doLogout = () => {
    localStorage.removeItem('user_data');
    navigate('/');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-logo">Cozy Reading</span>
        <span className="sidebar-tagline">your reading space</span>
      </div>
      <div className="sidebar-divider" />
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-user">
        <span className="sidebar-user-name">{ud.firstName} {ud.lastName}</span>
        <span className="sidebar-user-label">reader</span>
        <button className="sidebar-logout-btn" onClick={doLogout}>Log out</button>
      </div>
    </aside>
  );
};

export default Sidebar;
