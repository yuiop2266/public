import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MyButton from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Box, CircularProgress, TextField, Typography } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import { useAuthStore } from '../../store/useAuthStore';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import { usePosts } from '../../data/usePostData';
import { useAddComment, useComments, useDeleteComment } from '../../data/useCommentData';

function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const { userInfo } = useAuthStore();

  // 게시글 데이터 가져오기
  const { data: posts, refetch } = usePosts();

  // 다국어 처리
  const {t} = useTranslation();

  const post = posts?.find((p) => p.id === Number(id));
  const [newComment, setNewComment] = useState('');

  // 댓글 관련 훅
  const { data: comments, isLoading, isError, error } = useComments(id ?? 0);
  const addComment = useAddComment(id ?? 0);
  const deleteComment = useDeleteComment(id ?? 0);

  // 댓글 삭제 핸들러
  const handleDelete = (idToDelete: number) => {
    deleteComment(idToDelete);
  };

  // 댓글 추가 핸들러
  const handleAddComment = () => {
    if (newComment.trim()) {
      addComment.mutate(newComment.trim());
      setNewComment('');
    }
  };

  useEffect(() => {
    if (posts?.length === 0) {
      refetch(); 
    }
  }, []);

  // 스크롤 위치 최상단
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);


  if (!post) {
    return <div>{t("detail.notFound")}</div>;
  }
  return (
    <div className='flex flex-col justify-start min-h-[calc(100dvh-160px)] gap-10'>
      <div className='flex flex-col justify-between gap-8'>
        <div className="py-4 flex flex-col gap-4">
              <h1 className="text-2xl font-bold">{post.title}</h1>
              <p className="text-gray-600">{t("detail.label.author")}: {post.userId}</p>
              <div className="mt-4 text-lg">{post.body}</div>
          </div>
          <div className='flex justify-center items-center'>
              <Link to={'/'}>
                  <MyButton variant='contained'>{t("detail.button.list")}</MyButton>
              </Link>
          </div>
      </div>
      <Box sx={{borderTop: '1px solid #ddd', paddingTop: 4}}>
        <Typography variant="h5" sx={{fontSize: '16px'}}>{t("detail.comment.label")}</Typography>
       
        {/* 댓글 없을때 */}
        {
           comments && comments.comments
          .filter((comment: any) => comment.postId === Number(id)).length === 0 &&
          <Typography  variant='subtitle1' color="text.secondary" sx={{ mt : 2}}>
            {t("detail.comment.empty")}
          </Typography>
        }        
        {/* 댓글 5개 */}
        {
          comments &&
          comments.comments
          .filter((comment: any) => comment.postId === Number(id))           
          .slice(0, 5)
          .map((comment: any) => (
            <Box
              key={comment.id + Date.now()}
              sx={{
                mt: 2,
                p: 2,
                border: '1px solid #ccc',
                borderRadius: 1,
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              {/* 왼쪽: 유저 + 댓글 내용 */}
              <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon fontSize="small" color="action" />
                  <Typography variant="subtitle1" fontWeight="bold">
                    {comment.user.username}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {comment.body}
                </Typography>
              </Box>

              {/* 오른쪽: 삭제 버튼 */}
              {
                userInfo && userInfo.role === 'admin' &&
                <button
                  className='inline-block mr-2'
                  onClick={() => handleDelete(comment.id)}
                >
                  <DeleteForeverIcon/>
                </button>
              }             
            </Box>
          ))
          }
          {/* 로딩중 */}
          {
            isLoading && 
              <Box sx={{ display: 'flex' }}>
                <CircularProgress/>
              </Box>
          }
          {/* 에러 */}
          {
            isError && <div>오류: {(error as Error).message}</div>
          }
            {/* 댓글 작성 */}
            {
               userInfo && (userInfo.role === 'admin' || userInfo.role === 'user') &&
               <Box mt={4} display="flex" flexDirection="column" gap={2}>
                <TextField
                  label={t("detail.comment.placeholder")}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                />
                <MyButton variant="contained" onClick={handleAddComment}>
                  {t("detail.comment.button")}
                </MyButton>
              </Box>
            }
           
      </Box>
    </div>
    
  );
}

export default PostDetail;
