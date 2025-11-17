import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();

  const getRoleLabel = (role) => {
    const roles = {
      admin: 'Administrador',
      farmer: 'Agricultor',
      vendor: 'Tendero',
      transporter: 'Transportador'
    };
    return roles[role] || role;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <img src="/assets/nav.png" alt="Aggro App agricultural management platform logo featuring stylized produce elements in green branding colors" className="login-logo" />
          {/* <span className="navbar-logo">🌱</span>
          <span className="navbar-title">Aggro App</span> */}
        </div>
        
        <div className="navbar-user">
          <span className="user-name">{user?.name}</span>
          <span className="user-role">{getRoleLabel(user?.role)}</span>
          <button onClick={logout} className="btn btn-sm btn-outline">
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
