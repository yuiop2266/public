import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/useAuthStore';

export interface Comment {
  id: string | number;
  body: string;
  postId: number;
  likes: number;
  user: {
    id: string;
    username: string;
    fullName: string;
  };
}

// 1. 댓글 목록 가져오기
export const useComments = (postId: string | number) =>
  useQuery<{ comments: Comment[] }>({
    queryKey: ['dummy-comments', postId],
    queryFn: async () => {
      const res = await fetch('https://dummyjson.com/comments');
      if (!res.ok) throw new Error('댓글 불러오기 실패');
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

// 2. 댓글 추가
export const useAddComment = (postId: string | number) => {
  const queryClient = useQueryClient();
  const { userInfo } = useAuthStore();

  return useMutation({
    mutationFn: async (text: string): Promise<Comment> => {
      return {
        id: `${userInfo?.uid ?? 'user'}_${Date.now()}`,
        body: text,
        postId: Number(postId),
        likes: 0,
        user: {
          id: userInfo?.uid ?? userInfo?.email ?? '',
          username: userInfo?.name ?? 'user',
          fullName: userInfo?.name ?? 'user',
        },
      };
    },
    onSuccess: (newComment) => {
      queryClient.setQueryData<{ comments: Comment[] }>(
        ['dummy-comments', postId],
        (oldData) => {
          if (!oldData) return { comments: [newComment] };
          return {
            ...oldData,
            comments: [newComment, ...oldData.comments],
          };
        }
      );
    },
  });
};

// 3. 댓글 삭제
export const useDeleteComment = (postId: string | number) => {
  const queryClient = useQueryClient();
  return (idToDelete: number | string) => {
    queryClient.setQueryData<{ comments: Comment[] }>(
      ['dummy-comments', postId],
      (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          comments: oldData.comments.filter((c) => c.id !== idToDelete),
        };
      }
    );
  };
};
