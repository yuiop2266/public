import React, { useState } from 'react';
import {
  Box,
  TextField,
  Alert,
  CircularProgress,
} from '@mui/material';
import MyButton from './ui/Button';
import { useTranslation } from 'react-i18next';
import { login } from '../util/firebaseAuth';

interface LoginFormProps {
  onSuccess: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const {t} = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 에러 메시지 다국어 처리
  // const getErrorMessage = (code: string) => {
  //   switch (code) {
  //     case 'user':
  //       return t('auth.login.error.user');
  //     case 'email':
  //       return t('auth.login.error.email');
  //     case 'password':
  //       return t('auth.login.error.password');
  //     case 'all':
  //       return t('auth.login.error.all');
  //     default:
  //       return t('auth.login.error.default');
  //   }
  // };

  // 로그인 버튼 이벤트
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      setEmail('');
      setPassword('');
      setLoading(false);
      onSuccess?.();
    } catch (err: any) {
      setLoading(false);
      console.error(err.message);
      setError(t(err.message));
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 400,
        mx: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        mt: 2,
      }}
    >
      {/* 에러시 보여지는 alert */}
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label={t("auth.login.label.email")}
        type="email"
        required
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label={t("auth.login.label.password")}
        type="password"
        required
        fullWidth
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <MyButton
        type="submit"
        variant="contained"
        fullWidth
        disabled={loading}
      >
        {loading ?  
          <Box sx={{ display: 'flex' }}>
            <CircularProgress size="30px"/>
          </Box> : 
          t("auth.login.button")}
      </MyButton>
    </Box>
  );
};

export default LoginForm;
