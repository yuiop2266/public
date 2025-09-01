import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User,
  } from 'firebase/auth';
  import { auth, db } from './firebase';
  import { ExtendedUser, useAuthStore } from '../store/useAuthStore';
  import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { getErrorMessageKey } from './errorMap';

  // 회원가입
  export const signin = async (
    name: string,
    email: string,
    password: string,
    role: 'admin' | 'user' | 'guest'
  ) => {
    try {
      // firebase 계정 생성
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;
  
      // firestore에 사용자 정보 저장
      try {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          name,
          role,
          createdAt: serverTimestamp(),
        });
      } catch (firestoreError: any) {
        console.error('firestore 저장 오류:', firestoreError.code, firestoreError.message);
        throw new Error('사용자 정보 저장에 실패했습니다.');
      }
  
      // 병합
      const extendedUser: ExtendedUser = {
        ...user,
        name,
        role,
      };
  
      useAuthStore.getState().setUser(extendedUser);
  
      return extendedUser;
    } catch (authError: any) {
      console.error('firebase auth 회원가입 오류:', authError.code, authError.message);
  
      // 에러 매핑
      const messageKey = getErrorMessageKey(authError.code);
      throw new Error(messageKey); 
    }
  };
  
  // 로그인
  export const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
  
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const additionalData = userDoc.exists() ? userDoc.data() : {};
  
      const extendedUser: ExtendedUser = {
        ...user,
        name: additionalData.name,
        role: additionalData.role,
      };
  
      useAuthStore.getState().setUser(extendedUser);
    } catch (authError: any) {
      console.error('firebase auth 로그인 오류:', authError.code, authError.message);
  
      // 에러 매핑
      const messageKey = getErrorMessageKey(authError.code);
      throw new Error(messageKey); 
    }
  };
  
  // 로그아웃
  export const logout = async () => {
    await signOut(auth);
    useAuthStore.getState().logout();
  };
  
  // 로그인 상태 지속 확인
  export const loginCheck = () => {
    onAuthStateChanged(auth, async (user: User | null) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const additionalData = userDoc.exists() ? userDoc.data() : {};
  
          const extendedUser: ExtendedUser = {
            ...user,
            name: additionalData.name,
            role: additionalData.role,
          };
  
          useAuthStore.getState().setUser(extendedUser);
        } catch (error) {
          console.error('Firestore 유저 데이터 불러오기 실패:', error);
          // 실패 시 최소한 기본 유저 정보라도 저장
          useAuthStore.getState().setUser(user);
        }
      } else {
        useAuthStore.getState().logout();
      }
    });
  };
  