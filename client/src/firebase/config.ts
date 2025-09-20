import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyC0IBnjwoflO8NOeL7FbCwqyWFdC9VHd4s",
  authDomain: "student-management-syste-6b823.firebaseapp.com",
  projectId: "student-management-syste-6b823",
  storageBucket: "student-management-syste-6b823.firebasestorage.app",
  messagingSenderId: "634170881512",
  appId: "1:634170881512:web:3ed25b0911ead1d77de05d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);