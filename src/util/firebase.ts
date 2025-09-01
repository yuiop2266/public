// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAyqE5RIEWS6oNCyWs3h-b69fY9VOV5tKM",
  authDomain: "my-test-f7998.firebaseapp.com",
  projectId: "my-test-f7998",
  storageBucket: "my-test-f7998.firebasestorage.app",
  messagingSenderId: "810736610409",
  appId: "1:810736610409:web:94e304b48eee90111ec6f8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// auth 초기화
export const auth = getAuth(app);
// firestore 초기화
export const db = getFirestore(app); 
