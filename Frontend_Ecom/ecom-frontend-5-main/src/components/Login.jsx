import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import axios from '../axios';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState(JSON.parse(localStorage.getItem('users') || '[]'));

  const onSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (isLogin) {
        // Login logic - call backend
        const response = await axios.post('/auth/login', {
          username: form.username,
          password: form.password
        });
        
        if (response.data) {
          const user = response.data;
          login(user.username, user.role, form.password);
          navigate('/');
        }
      } else {
        // Signup logic - call backend
        const response = await axios.post('/auth/register', {
          username: form.username,
          password: form.password
        });
        
        if (response.data) {
          const user = response.data;
          login(user.username, user.role, form.password);
          navigate('/');
        }
      }
    } catch (error) {
      if (error.response?.status === 400) {
        alert('User already exists. Please login.');
      } else if (error.response?.status === 404) {
        alert('Invalid username or password');
      } else {
        alert('Error: ' + (error.response?.data || error.message));
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-tabs">
          <button 
            className={`login-tab ${isLogin ? 'active' : ''}`} 
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={`login-tab ${!isLogin ? 'active' : ''}`} 
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>
        <div className="login-form">
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input 
                className="form-control" 
                value={form.username} 
                onChange={e => setForm({ ...form, username: e.target.value })}
                placeholder="Enter your username"
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={form.password} 
                onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="Enter your password"
                required
              />
            </div>
            <button className="btn-login" type="submit">
              {isLogin ? 'Login' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;


