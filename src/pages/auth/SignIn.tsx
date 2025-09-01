import React, { useState } from 'react';
import SigninForm from '../../components/SigninForm';
import { signin } from '../../util/firebaseAuth';
import { useNavigate } from 'react-router-dom';

function Signin() {
    const navigate = useNavigate();
  
    const handleSuccess = () => {
      navigate('/');
    };
  
    return (
      <div>
        <SigninForm onSuccess={handleSuccess}/>
      </div>
    );
  }

export default Signin;
