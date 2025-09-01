import React from 'react';
import LoginForm from '../../components/LoginForm';
import { useNavigate } from 'react-router-dom';
import { login } from '../../util/firebaseAuth';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/');
  };


  return <LoginForm onSuccess={handleSuccess}/>;
};

export default LoginPage;
