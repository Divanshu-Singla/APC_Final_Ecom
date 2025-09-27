// This component is now integrated into Login.jsx as a toggle form
// Keeping this file for backward compatibility but redirecting to login
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  
  React.useEffect(() => {
    navigate('/login');
  }, [navigate]);

  return null;
};

export default Signup;


