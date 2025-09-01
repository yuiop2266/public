import { redirect } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

// firebase 로그인 상태 확인
export const getFirebaseUser = (): Promise<User | null> =>
  new Promise<User | null>((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe(); // 등록 해제
      resolve(user);
    });
  });

// 로그인 안 된 경우 /auth로 리디렉트
export async function requireAuth() {
  const user = await getFirebaseUser();
  if (!user) return redirect('/auth');
  return null;
}

// 로그인 된 경우 /로 리디렉트
export async function redirectIfLoggedIn() {
  const user = await getFirebaseUser();
  if (user) return redirect('/');
  return null;
}
