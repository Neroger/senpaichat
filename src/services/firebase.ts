// src/services/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase'den kopyaladığın config'i buraya yapıştır
const firebaseConfig = {
  apiKey: "AIzaSyD3oC4uKr9pxjAiqHC-uyQVRqqeWK-Nwls",
  authDomain: "senpaichat-55f13.firebaseapp.com",
  projectId: "senpaichat-55f13",
  storageBucket: "senpaichat-55f13.firebasestorage.app",
  messagingSenderId: "955050016939",
  appId: "1:955050016939:web:83cb6072685be87a0937ee"
};


// Firebase'i başlat
const app = initializeApp(firebaseConfig);

// Auth ve Firestore servislerini al
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;