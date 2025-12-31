import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="logo">ProManage</Link>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/items" className={`nav-link ${isActive('/items')}`}>Dashboard</Link>
        <Link to="/add" className={`nav-link ${isActive('/add')}`}>New Project</Link>
      </div>
    </nav>
  );
};

export default Navbar;
