import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    console.log('Login form submitted with:', { email, password });
    
    try {
      const result = await login(email, password);
      console.log('Login result:', result);
      
      if (!result.success) {
        setError(result.error);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Error al iniciar sesión');
    }
    
    setLoading(false);
  };

  const demoUsers = [
    { email: 'admin@aggro.com', password: 'admin123', role: 'Administrador' },
    { email: 'juan@example.com', password: 'farmer123', role: 'Agricultor' },
    { email: 'luis@tienda.com', password: 'vendor123', role: 'Tendero' },
    { email: 'pedro@transporte.com', password: 'transport123', role: 'Transportador' }
  ];

  const fillDemo = (user) => {
    setEmail(user.email);
    setPassword(user.password);
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          {/* <h1>🌱 Aggro App</h1> */}
          <img src="/assets/login.jpg" alt="Aggro App agricultural management platform logo featuring stylized produce elements in green branding colors" className="login-logo" />
          <p><b>Gestión de frutas, verduras y hortalizas</b></p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="alert alert-error">{error}</div>}
          
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="********"
            />
          </div>

          <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
            {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-title">Usuarios de prueba:</p>
          <div className="demo-users">
            {demoUsers.map((user, index) => (
              <button
                key={index}
                className="demo-user-btn"
                onClick={() => fillDemo(user)}
                type="button"
              >
                <span className="demo-role">{user.role}</span>
                <span className="demo-email">{user.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
