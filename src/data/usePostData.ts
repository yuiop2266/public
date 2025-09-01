import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';


export interface Post {
    id: number;
    title: string;
    body: string;
    userId: string | null;
  }

// 초기 데이터 fetch
export const usePosts = () => {
  return useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: async () => {
      const res = await axios.get('https://dummyjson.com/posts');
      return res.data.posts;
    },
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};

// 추가
export const useAddPost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newPost: Post) => newPost, // 서버 요청 없음
    onSuccess: (newPost) => {
      queryClient.setQueryData<Post[]>(['posts'], (old) => {
        return old ? [newPost, ...old] : [newPost];
      });
    },
  });
};

// 삭제
export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => id, // 서버 요청 없음
    onSuccess: (id) => {
      queryClient.setQueryData<Post[]>(['posts'], (old) =>
        old?.filter((p) => p.id !== id) ?? []
      );
    },
  });
};
