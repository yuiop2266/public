// components/SigninForm.tsx
import React, { useState } from 'react';
import {
  Box,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import MyButton from './ui/Button';
import { signin } from '../util/firebaseAuth';
import { useTranslation } from 'react-i18next';

interface SigninFormProps {
  onSuccess?: () => void;
  error?: string;
}

const SigninForm: React.FC<SigninFormProps> = ({ onSuccess }) => {
  const {t} = useTranslation();
  const roles = [
    { value: 'admin', label: t("auth.register.role.admin") },
    { value: 'user', label: t("auth.register.role.user") },
    { value: 'guest', label: t("auth.register.role.guest") },
  ];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'user' | 'guest'>('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 회원가입 이벤트
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if(name.length === 0) {
      setError(t("auth.register.error.missingName"));
      setLoading(false);
      return;
    } 

    try {
      await signin(name, email.trim(), password, role);
    
      // 상태 초기화
      setName('');
      setEmail('');
      setPassword('');
      setRole('user');
      setLoading(false);
    
      onSuccess?.();
    } catch (err: any) {
      setLoading(false);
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
      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label={t("auth.register.label.name")}
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        label={t("auth.register.label.email")}
        type="email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label={t("auth.register.label.password")}
        type="password"
        fullWidth
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <TextField
        select
        label={t("auth.register.label.role")}
        value={role}
        onChange={(e) => setRole(e.target.value as 'admin' | 'user' | 'guest')}
        fullWidth
      >
        {roles.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>

      <MyButton type="submit" variant="contained" fullWidth disabled={loading}>
        {loading ? 
          <Box sx={{ display: 'flex' }}>
            <CircularProgress size="30px"/>
          </Box> : t("auth.register.button")}
      </MyButton>
    </Box>
  );
};

export default SigninForm;
