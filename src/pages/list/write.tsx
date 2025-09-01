import React, { useEffect, useState } from 'react';
import { Box, TextField, Typography, Alert } from '@mui/material';
import { useAuthStore } from '../../store/useAuthStore';
import MyButton from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';
import { Post, useAddPost, usePosts } from '../../data/usePostData';

function Write() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  
  const {userInfo} = useAuthStore();

  // 게시글 리액트쿼리
  const { data: posts, isLoading } = usePosts();
  // 게시글 추가 리액트쿼리
  const addPost = useAddPost();

  const navigate = useNavigate();

  // 다국어 처리
  const {t} = useTranslation();
  // alert
  const [alertMessage, setAlertMessage] = useState<string | null>(null);  

  // 글 저장 핸들러
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
        setAlertMessage(t("write.alert.error"));
        return;
      }

    // 새 게시글 객체 생성 (임시 id, userId)
    const newPost: Post = {
      id: (posts?.length ?? 0) + 1,
      title: title.trim(),
      body: body.trim(),
      userId: userInfo?.uid ?? '',
    };
    // 게시글 추가
    addPost.mutate(newPost);
    setAlertMessage(t("write.alert.success"));

    // 초기화
    setTitle('');
    setBody('');
    navigate('/');
  };

  useEffect(() => {
    if (userInfo && userInfo.role !== 'admin' && userInfo.role !== 'user') {
      navigate('/');
    }
  }, [userInfo, navigate]);

  useEffect(() => {
    setAlertMessage(null);
  }, [i18n.language])

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mt: 4,
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom>
      {t("write.title")}
      </Typography>

      {alertMessage && (
       <Alert severity="error">
            {alertMessage}
        </Alert>
        )}

      <TextField
        label={t("write.label.title")}
        variant="outlined"
        fullWidth
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextField
        label={t("write.label.contents")}
        variant="outlined"
        fullWidth
        multiline
        rows={6}
        value={body}
        onChange={(e) => setBody(e.target.value)}
       
      />

      <MyButton type="submit" variant="contained" size="large">
        {t("write.button")}
      </MyButton>
    </Box>
  );
}

export default Write;
