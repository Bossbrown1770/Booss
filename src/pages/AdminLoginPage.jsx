import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { setAdminAccess } = useContext(AuthContext);

  const ADMIN_PASSWORD = "DIEULIMBO"; // The secret password

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('admin_access', 'true');
      setAdminAccess(true);
      navigate('/upload');
    } else {
      setMessage('Incorrect password.');
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Admin Login</h1>
      <div className="card p-4 shadow-sm mx-auto" style={{ maxWidth: '400px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Admin Password"
              name="password"
              value={password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Login</button>
          </div>
        </form>
        {message && <div className="mt-3 alert alert-danger text-center">{message}</div>}
      </div>
    </div>
  );
};

export default AdminLoginPage;
